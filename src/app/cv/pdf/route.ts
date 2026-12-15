import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import type { NextRequest } from 'next/server';

// Renders /cv to an A4 PDF with headless Chrome, so every export gets the same page box,
// running footer (styles.ts, PrintPage), embedded fonts, title and file name.
// Dev-only, like /cv itself.

const isEnabled = process.env.NODE_ENV === 'development' || process.env.CV_ENABLED === 'true';

export const dynamic = 'force-dynamic';

// chrome-headless-shell from the Puppeteer cache. Never the desktop Google Chrome app: a headless
// copy of it registers as the user's browser on macOS.
function findChrome(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const root = join(homedir(), '.cache/puppeteer/chrome-headless-shell');
  if (!existsSync(root)) return null;
  const versions = readdirSync(root).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  for (const version of versions) {
    for (const dir of readdirSync(join(root, version))) {
      const bin = join(root, version, dir, 'chrome-headless-shell');
      if (existsSync(bin)) return bin;
    }
  }
  return null;
}

export async function GET(request: NextRequest) {
  if (!isEnabled) return new Response('Not found', { status: 404 });

  const lang = request.nextUrl.searchParams.get('lang') === 'lt' ? 'lt' : 'en';
  const fileName = lang === 'en' ? 'Simas-Zurauskas-CV.pdf' : 'Simas-Zurauskas-CV-LT.pdf';

  const executablePath = findChrome();
  if (!executablePath) {
    return new Response(
      'No chrome-headless-shell found. Install it with: npx @puppeteer/browsers install chrome-headless-shell@stable --path ~/.cache/puppeteer (or set CHROME_PATH).',
      { status: 501 },
    );
  }

  const { default: puppeteer } = await import('puppeteer-core');
  const browser = await puppeteer.launch({ executablePath, headless: true });
  try {
    const page = await browser.newPage();
    const url = new URL(`/cv?lang=${lang}`, request.nextUrl.origin);
    await page.goto(url.href, { waitUntil: 'networkidle0', timeout: 90_000 });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
    return new Response(Buffer.from(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Cache-Control': 'no-store',
      },
    });
  } finally {
    await browser.close();
  }
}
