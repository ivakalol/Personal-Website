import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Optional asset utility. The generated PNG is tracked and needs no build-time browser.
const font = await readFile(
  new URL(
    '../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2',
    import.meta.url,
  ),
);
const artwork = await readFile(new URL('../public/images/layers.svg', import.meta.url));
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}),
});
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(`<style>
    @font-face{font-family:Space;src:url(data:font/woff2;base64,${font.toString('base64')})}
    *{box-sizing:border-box}body{margin:0;background:#090c12;color:#f2f4f8;font-family:Space,sans-serif;width:1200px;height:630px;overflow:hidden}
    main{position:relative;padding:55px 65px;height:100%;border-top:5px solid #a44869}
    .top{font-family:monospace;font-size:12px;color:#bd8fa6;letter-spacing:2px}
    h1{font-size:110px;font-weight:500;line-height:.95;letter-spacing:-8px;margin:76px 0 23px;position:relative;z-index:1}h1 span{color:#a44869}
    p{font-size:20px;color:#9ca7ba;margin:0}img{position:absolute;right:-15px;top:-10px;width:670px;height:670px}
    footer{position:absolute;bottom:45px;left:65px;right:65px;border-top:1px solid #ffffff22;padding-top:20px;display:flex;justify-content:space-between;font-size:15px;color:#9ca7ba}footer b{font-weight:400;color:#f2f4f8}
  </style><main><div class="top">BUILT IN LAYERS / PERSONAL PORTFOLIO</div><h1>IVAYLO<br>CHERNEV<span>.</span></h1><p>Engineering × Creativity</p><img alt="" src="data:image/svg+xml;base64,${artwork.toString('base64')}"><footer><b>ivaylo.tech</b><span>Software development. Design. Curiosity.</span></footer></main>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: fileURLToPath(new URL('../public/images/social-cover.png', import.meta.url)),
  });
} finally {
  await browser.close();
}
