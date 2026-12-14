import { writeFile } from 'node:fs/promises';
import { Bot } from 'lucide-react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';

const save = (path, data) => writeFile(new URL('../' + path, import.meta.url), data);

function agent({ size = 80, radius = 22 } = {}) {
  const inset = (96 - size) / 2;
  const robot = renderToStaticMarkup(
    createElement(Bot, { size, x: inset, y: inset, color: '#61dbc0', strokeWidth: 2.6 }),
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
  <rect width="96" height="96" rx="${radius}" fill="#101114"/>
  ${robot}
</svg>\n`;
}

const png = (size, options) =>
  sharp(Buffer.from(agent(options)), { density: 576 })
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

await save('src/app/icon0.svg', agent());
await save('src/app/icon1.png', await png(96));
await save('src/app/favicon.ico', await favicon([48, 32, 16]));
await save('src/app/apple-icon.png', await png(180, { radius: 0 }));
for (const size of [192, 512]) {
  await save(`public/web-app-manifest-${size}x${size}.png`, await png(size));
  await save(`public/maskable-${size}x${size}.png`, await png(size, { size: 68, radius: 0 }));
}
