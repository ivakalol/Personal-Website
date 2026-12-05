// Renders the static fallback for the Hero from the real WebGL scene (opening composition).
// Usage: npm run build && npm run preview  (in another terminal), then
//        node scripts/capture-hero-artwork.mjs [http://127.0.0.1:4173/]
// Output: .qa/hero-artwork.png → convert with scripts/optimize-artwork.py to public/images/hero-contours.webp
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const url = process.argv[2] ?? 'http://127.0.0.1:4173/';
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage({
  viewport: { width: 1600, height: 1000 },
  deviceScaleFactor: 1,
  reducedMotion: 'reduce',
});
await page.goto(url, { waitUntil: 'networkidle' });
await page.locator('.environment[data-scene="live"]').waitFor({ timeout: 20_000 });
await page.waitForTimeout(1500);
await page.addStyleTag({
  content: '.hero-content,.hero-atmosphere,.site-header,.map-labels{opacity:0!important}',
});
await mkdir('.qa', { recursive: true });
await page.locator('.environment').screenshot({ path: '.qa/hero-artwork.png' });
await browser.close();
console.log('wrote .qa/hero-artwork.png');
