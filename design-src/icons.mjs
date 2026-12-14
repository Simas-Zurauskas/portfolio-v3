import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const save = (path, data) => writeFile(new URL('../' + path, import.meta.url), data);

function probe(scale = 1) {
  const tile = scale < 1;
  const ribs = [52, 82, 94, 82, 52]
    .map((height, index) => `<rect x="${4 + 18 * index}" y="${48 - height / 2}" width="16" height="${height}" rx="8"/>`)
    .join('');
  const wave = (y, fill) => `<path fill="${fill}" d="M0 0H96V${y}C62 ${y - 23} 34 ${y + 23} 0 ${y}Z"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
  <defs>
    <clipPath id="pins">${ribs}</clipPath>
    <linearGradient id="steel" x2="0" y2="1">
      <stop stop-color="#b3c2d6"/><stop offset="1" stop-color="#586781"/>
    </linearGradient>
    <linearGradient id="ink" x2="0" y2="1">
      <stop offset=".62" stop-color="#151e33"/><stop offset="1" stop-color="#4f6381"/>
    </linearGradient>
    <linearGradient id="emerald" x2="1" y2="0">
      <stop stop-color="#007968"/><stop offset=".5" stop-color="#00b693"/><stop offset="1" stop-color="#007565"/>
    </linearGradient>${
      tile
        ? `
    <linearGradient id="shine">
      <stop stop-opacity=".28"/><stop offset=".24" stop-color="white" stop-opacity=".24"/>
      <stop offset=".52" stop-opacity="0"/><stop offset="1" stop-opacity=".32"/>
    </linearGradient>`
        : ''
    }
  </defs>
${tile ? '<rect width="96" height="96" fill="white"/>' : ''}
  <g transform="translate(48 48) rotate(-23) scale(${scale}) translate(-48 -48)" clip-path="url(#pins)">
    <path fill="url(#ink)" d="M0 0H96V96H0Z"/>
    ${wave(60, 'url(#emerald)')}
    ${wave(36, 'url(#steel)')}
${tile ? `<g fill="url(#shine)">${ribs}</g>` : ''}
  </g>
</svg>\n`.replace(/\n *\n/g, '\n');
}

const png = (size, scale = 1) =>
  sharp(Buffer.from(probe(scale)), { density: 576 })
    .resize(size, size)
    .png()
    .toBuffer();

async function favicon(sizes) {
  const images = await Promise.all(sizes.map((size) => png(size)));
  const header = Buffer.alloc(6 + 16 * sizes.length);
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
  return Buffer.concat([header, ...images]);
}

await save('src/app/icon0.svg', probe());
await save('src/app/icon1.png', await png(96));
await save('src/app/favicon.ico', await favicon([48, 32, 16]));
await save('src/app/apple-icon.png', await png(180, 0.82));
for (const size of [192, 512]) {
  await save(`public/web-app-manifest-${size}x${size}.png`, await png(size, 0.82));
  await save(`public/maskable-${size}x${size}.png`, await png(size, 0.74));
}
