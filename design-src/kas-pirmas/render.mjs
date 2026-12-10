// Renders cover.html (1600×900) at double resolution into out/cover.png.
// Then: cwebp -q 90 -resize 2560 1440 out/cover.png -o ../../public/images/proj/kas-pirmas-cover.webp
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, sleep } from '/Users/simaszurauskas/.claude/skills/mood-board-creator/scripts/cdp.mjs';

const root = dirname(fileURLToPath(import.meta.url));
mkdirSync(join(root, 'out'), { recursive: true });
const b = await launch({ width: 1600, height: 900 });
try {
  await b.send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 2, mobile: false });
  await b.goto(`file://${join(root, 'cover.html')}`, 1500);
  await b.eval('document.fonts.ready.then(() => 1)');
  await sleep(900);
  const r = await b.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1600, height: 900, scale: 1 } });
  writeFileSync(join(root, 'out', 'cover.png'), Buffer.from((r.result || r).data, 'base64'));
} finally {
  await b.close();
}
