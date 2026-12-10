// Renders the showcase at double resolution.
//   node render.mjs            all screens (1120×700) and covers (1600×900) into out/
//   node render.mjs cover-1    one file by name
// Then: cwebp -q 88 -resize 2560 1440 out/cover-N.png -o ../../public/images/proj/tool-cover-N.webp
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, sleep } from '/Users/simaszurauskas/.claude/skills/mood-board-creator/scripts/cdp.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const only = process.argv[2];
const jobs = [
  ...readdirSync(join(root, 'screens')).filter((f) => f.endsWith('.html')).map((f) => ({ dir: 'screens', f, w: 1120, h: 700 })),
  ...readdirSync(join(root, 'covers')).filter((f) => f.endsWith('.html')).map((f) => ({ dir: 'covers', f, w: 1600, h: 900 })),
].filter((j) => !only || j.f === `${only}.html`);

mkdirSync(join(root, 'out'), { recursive: true });
const b = await launch({ width: 1600, height: 900 });
try {
  for (const j of jobs) {
    await b.send('Emulation.setDeviceMetricsOverride', { width: j.w, height: j.h, deviceScaleFactor: 2, mobile: false });
    await b.goto(`file://${join(root, j.dir, j.f)}`, 1200);
    await b.eval('document.fonts.ready.then(() => 1)');
    await sleep(700);
    const r = await b.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: j.w, height: j.h, scale: 1 } });
    writeFileSync(join(root, 'out', j.f.replace('.html', '.png')), Buffer.from((r.result || r).data, 'base64'));
    console.log(j.dir, j.f);
  }
} finally {
  await b.close();
}
