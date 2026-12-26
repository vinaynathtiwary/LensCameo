import fs from 'node:fs';
import assert from 'node:assert/strict';

const read = file => fs.readFileSync('out/' + file, 'utf8');
const paths = fs.readdirSync('out', {recursive:true})
  .filter(x => x.endsWith('.html') && !['404.html','_not-found.html'].includes(x));
const sitemap = read('sitemap.xml');
const approved = JSON.parse(fs.readFileSync('data/approved.json', 'utf8'));
const projectIds = approved.map(p => p.id).sort();
const mediaIds = fs.existsSync('out/portfolio') ? fs.readdirSync('out/portfolio').sort() : [];
assert.deepEqual(mediaIds, projectIds, 'Unexpected or missing portfolio media');
const storyIds = fs.readdirSync('out/work').filter(x => x.endsWith('.html') && !['photo.html','film.html'].includes(x)).map(x => x.slice(0,-5)).sort();
assert.deepEqual(storyIds, projectIds, 'Unexpected or missing project pages');
const titles = new Set();
const descriptions = new Set();
let links = 0;
let samples = 0;
for (const file of paths) {
  const html = read(file);
  const route = file === 'index.html' ? '/' : '/' + file.replaceAll('\\','/').slice(0,-5);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, route);
  const url = 'https://www.lenscameo.com' + route;
  assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).href, url, route);
  const indexed = !html.includes('name="robots" content="noindex');
  assert.equal(sitemap.includes('<loc>' + url + '</loc>'), indexed, route);
  if (indexed) {
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert(title && !titles.has(title), route);
    assert(description && !descriptions.has(description), route);
    titles.add(title);
    descriptions.add(description);
  }
  assert(!html.includes('/_next/image?') && !html.includes('Replace this slot'), route);
  for (const [,json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);
  for (const [,target] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const path = decodeURIComponent(target.split(/[?#]/)[0]);
    assert((fs.existsSync('out' + path) && fs.statSync('out' + path).isFile()) || fs.existsSync(path === '/' ? 'out/index.html' : 'out' + path + '.html'), route + ' → ' + target);
    links++;
  }
  const category = route.match(/^\/work\/([^/]+)\/(photo|film)$/);
  if (category && !indexed) {
    const draft = html.match(/https:\/\/wa.me\/917296096397[?]text=([^"]+)/)?.[1];
    assert(draft && decodeURIComponent(draft).includes(category[2] + ' samples'), route);
    assert(html.includes('/contact#' + route), route);
    samples++;
  }
  const image = html.match(/property="og:image" content="https:\/\/www.lenscameo.com([^"]+)"/)?.[1];
  assert(image && fs.statSync('out' + image).size, route);
  console.log(route, indexed ? 'index' : 'noindex');
}
assert(fs.existsSync('out/404.html') && read('robots.txt').includes('sitemap.xml'));
console.log({pages:paths.length,links,samples,indexed:titles.size});

const manifest = JSON.parse(read('manifest.webmanifest'));
for (const {src, sizes} of [...manifest.icons,
  {src:'/apple-icon.png', sizes:'180x180'},
  {src:'/apple-touch-icon.png', sizes:'180x180'}]) {
  const bytes = fs.readFileSync('out' + src);
  assert.equal(bytes.readUInt32BE(0), 0x89504e47);
  assert.equal(bytes.readUInt32BE(16) + 'x' + bytes.readUInt32BE(20), sizes);
}
const ico = fs.readFileSync('out/favicon.ico');
assert.equal(ico.readUInt16LE(2), 1);
assert.equal(ico.readUInt16LE(4), 4);
for (const [i,size] of [16,32,48,64].entries()) {
  const entry = 6 + i * 16;
  const start = ico.readUInt32LE(entry + 12);
  assert.equal(ico[entry], size);
  assert.equal(ico.readUInt32BE(start + 16), size);
  assert.equal(ico.readUInt32BE(start + 20), size);
}
assert(read('favicon.svg').includes('<path'));
assert(read('index.html').includes('/favicon.svg'));
console.log('Browser, Apple and manifest icons verified');
