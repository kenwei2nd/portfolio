// Capture the first ~5 seconds of each portfolio site into /public/works/<slug>.webm
// Usage:
//   npm i -D playwright
//   npx playwright install chromium
//   npm run capture
//
// You can re-run this any time the live sites change.

import { chromium } from 'playwright';
import { existsSync, mkdirSync, renameSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'public', 'works');
mkdirSync(outDir, { recursive: true });

// Keep this list in sync with src/data/works.ts (slug + href).
const sites = [
  { slug: 'aether',      url: 'https://aether-five-roan.vercel.app/' },
  { slug: 'maxx',        url: 'https://maxx-beryl.vercel.app/' },
  { slug: 'l-extrait',   url: 'https://l-extrait.vercel.app/' },
  { slug: 'integra',     url: 'https://integra-global-resources.vercel.app/' },
  { slug: 'fakejordan',  url: 'https://fakejordan.vercel.app/' },
  { slug: 'threejs-01',  url: 'https://3-js-demo-site-1.vercel.app/' },
  { slug: 'threejs-02',  url: 'https://3-js-demo-site-2.vercel.app/' },
  { slug: 'threejs-03',  url: 'https://3-js-demo-site-3.vercel.app/' },
  { slug: 'apex-os',     url: 'https://apex-os-pied-mu.vercel.app/' },
  { slug: 'stillpoint',  url: 'https://wellness-site-steel.vercel.app/' },
  { slug: 'phantom',     url: 'https://phantom-gallery-ten.vercel.app/' },
];

// Optionally capture only a subset: `SLUGS=apex-os,phantom npm run capture`
const only = process.env.SLUGS?.split(',').map((s) => s.trim()).filter(Boolean);
const targets = only ? sites.filter((s) => only.includes(s.slug)) : sites;

const CAPTURE_MS = 5000;
const VIEWPORT = { width: 1280, height: 800 };

const browser = await chromium.launch();

for (const { slug, url } of targets) {
  const target = join(outDir, `${slug}.webm`);
  process.stdout.write(`▸ ${slug.padEnd(12)} ${url} … `);

  const context = await browser.newContext({
    viewport: VIEWPORT,
    recordVideo: { dir: outDir, size: VIEWPORT },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  let ok = false;
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForTimeout(CAPTURE_MS);
    ok = true;
  } catch (err) {
    console.error(`failed: ${err.message}`);
  }

  const video = page.video();
  await page.close();
  await context.close();

  if (ok && video) {
    const tmpPath = await video.path();
    if (existsSync(target)) rmSync(target);
    renameSync(tmpPath, target);
    console.log(`saved → ${target.replace(outDir, 'public/works')}`);
  }
}

await browser.close();
console.log('\nDone. Refresh the dev server and the cards will pick up the videos.');
