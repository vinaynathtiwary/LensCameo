import fs from 'node:fs/promises';
import sharp from 'sharp';

const exporting = process.argv.includes('--export');
const projects = JSON.parse(await fs.readFile('portfolio/projects.json', 'utf8'));
const approved = [];
const ids = new Set();
const required = value => {
  if (typeof value !== 'string' || !value.trim()) throw Error('Missing required portfolio text');
  return value.trim();
};
for (const p of projects) {
  if (p.status !== 'published' || p.publicUseApproved !== true) continue;
  const id = required(p.id);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || ids.has(id) || ['photo','film'].includes(id))
    throw Error('Invalid or duplicate project ID ' + id);
  ids.add(id);
  const dir = '/portfolio/' + id;
  if (exporting) await fs.mkdir('out' + dir, {recursive:true});
  async function source(file, extension) {
    if (!/^[a-z0-9_-]+[.][a-z0-9]+$/.test(file) || !extension.test(file))
      throw Error('Invalid media filename for ' + id);
    const path = 'portfolio/media/' + id + '/' + file;
    if (!(await fs.lstat(path)).isFile() || !(await fs.stat(path)).size)
      throw Error('Invalid media for ' + id);
    return path;
  }
  async function frame(image, name) {
    const path = await source(image.file, /[.](jpg|jpeg|png|webp)$/);
    const input = sharp(path).rotate();
    const {width, height, orientation} = await input.metadata();
    const rotated = orientation >= 5;
    const src = dir + '/' + name + '.webp';
    if (exporting) {
      await input.clone().resize({width:2048,height:2048,fit:'inside',withoutEnlargement:true})
        .webp({quality:86}).toFile('out' + src);
      await input.resize({width:800,withoutEnlargement:true}).webp({quality:80})
        .toFile('out' + dir + '/' + name + '-small.webp');
    }
    const w = rotated ? height : width;
    const large = Math.round(w * Math.min(1, 2048 / Math.max(width, height)));
    const srcSet = large > 800 ? dir + '/' + name + '-small.webp 800w, ' + src + ' ' + large + 'w' : undefined;
    return {src, srcSet, alt:required(image.alt), caption:image.caption || '',
      width:rotated ? height : width, height:rotated ? width : height};
  }
  const film = p.format === 'film';
  if (!film && (p.format !== 'photo' || !p.photos?.length)) throw Error('Missing photos for ' + id);
  const galleryImages = [];
  for (const photo of film ? [] : p.photos)
    galleryImages.push(await frame(photo, String(galleryImages.length)));
  const cover = film ? await frame(p.poster, 'poster') : galleryImages[p.cover ?? 0];
  if (!cover) throw Error('Invalid cover for ' + id);
  async function asset(file, ext) {
    const path = await source(file, ext);
    if (exporting) await fs.copyFile(path, 'out' + dir + '/' + file);
    return dir + '/' + file;
  }
  approved.push({id, title:required(p.title), category:required(p.category), format:p.format,
    summary:required(p.summary), location:p.location || '', featured:p.featured === true,
    coverImage:cover.src, coverAlt:cover.alt, galleryImages, isPreview:false,
    orientation:cover.width > cover.height ? 'landscape' : 'portrait', plateNumber:'', caption:cover.caption,
    videoPoster:film ? cover.src : '', videoUrl:film ? (p.youtubeId ? 'https://www.youtube.com/watch?v='+p.youtubeId : await asset(p.video, /[.](mp4|webm)$/)) : '',
    captions:film && p.captions ? await asset(p.captions, /[.]vtt$/) : undefined,
    duration:film ? p.duration : undefined, uploadDate:film ? p.uploadDate : undefined});
}
const json = JSON.stringify(approved, null, 2) + '\n';
if (!exporting) await fs.writeFile('data/approved.json', json);
else if (json !== await fs.readFile('data/approved.json','utf8'))
  throw Error('Portfolio changed during export. Rebuild before using out.');
console.log(approved.length + ' approved projects');
