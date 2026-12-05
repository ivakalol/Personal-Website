import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Optional asset utility: composes the Open Graph image from the real Hero artwork and portrait.
// The generated PNG is tracked, so builds never need a browser. Run: node scripts/generate-social-cover.mjs
const asset = (path) => readFile(new URL(`../${path}`, import.meta.url));
const font = await asset(
  'node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2',
);
const mono = await asset(
  'node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2',
);
const artwork = await asset('public/images/hero-contours.webp');
const portrait = await asset('public/images/portrait-960.webp');
const data = (buffer, type) => `data:${type};base64,${buffer.toString('base64')}`;

const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}),
});
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(`<style>
    @font-face{font-family:Space;src:url(${data(font, 'font/woff2')})}
    @font-face{font-family:Mono;src:url(${data(mono, 'font/woff2')})}
    *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;background:#090c12;color:#f2f4f8;font-family:Space,sans-serif}
    .art{position:absolute;inset:0;background:url(${data(artwork, 'image/webp')}) 50% 70%/cover;opacity:.95}
    .shade{position:absolute;inset:0;background:linear-gradient(90deg,#090c12 0%,rgba(9,12,18,.85) 38%,rgba(9,12,18,.1) 70%),linear-gradient(to top,#090c12,transparent 30%)}
    img{position:absolute;right:40px;bottom:-30px;height:620px;filter:drop-shadow(0 24px 40px rgba(0,0,0,.6))}
    main{position:absolute;left:64px;top:60px;bottom:54px;display:flex;flex-direction:column}
    .top{font-family:Mono;font-size:15px;letter-spacing:2px;color:#e290ad}
    h1{font-size:112px;font-weight:500;line-height:.9;letter-spacing:-6px;margin:64px 0 26px}
    p{font-size:26px;color:#c9d0dc;margin:0;line-height:1.3}
    footer{margin-top:auto;font-family:Mono;font-size:17px;color:#9ca7ba}footer b{font-weight:400;color:#f2f4f8}
  </style><div class="art"></div><div class="shade"></div><img alt="" src="${data(portrait, 'image/webp')}">
  <main><div class="top">SOFTWARE DEVELOPER · SOFIA</div><h1>Ivaylo<br>Chernev</h1><p>Software, design and creative technology.<br>CS & Business Administration at AUBG.</p><footer><b>ivaylo.tech</b> · Projects · Resume · Contact</footer></main>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: fileURLToPath(new URL('../public/images/social-cover.png', import.meta.url)),
  });
} finally {
  await browser.close();
}
