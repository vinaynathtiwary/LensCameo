import fs from 'node:fs/promises';
import sharp from 'sharp';

// Keep only the camera paths, centered on the original cream background.
const logo = await fs.readFile('public/LensCameo-Studio.svg', 'utf8');
const mark = logo.split('<path fill="#222224" transform="translate(150 790)')[0];
if (mark === logo || mark.match(/<path /g)?.length !== 6) {
  throw Error('Review the camera crop after changing the logo.');
}
const svg = mark.replace('width="5016" height="5016" viewBox="0 0 1254 1254"',
  'width="512" height="512" viewBox="311 177 632 632"') + '</svg>\n';
await fs.writeFile('public/favicon.svg', svg);
// Leave room around the full camera silhouette inside the rounded brand tile.
await fs.writeFile('public/lenscameo-camera.svg',
  svg.replace('311 177 632 632', '283 149 688 688'));
const png = size => sharp(Buffer.from(svg)).resize(size).png().toBuffer();
for (const size of [180, 192, 512]) {
  const bytes = await png(size);
  if (size === 180) await fs.writeFile('app/apple-icon.png', bytes);
  await fs.writeFile(size === 180 ? 'public/apple-touch-icon.png' : 'public/icon-' + size + '.png', bytes);
}

// ICO directory with one PNG payload per native browser icon size.
const sizes = [16, 32, 48, 64];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
images.forEach((image, i) => {
  const entry = 6 + 16 * i;
  header[entry] = header[entry + 1] = sizes[i];
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(image.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += image.length;
});
await fs.writeFile('app/favicon.ico', Buffer.concat([header, ...images]));
