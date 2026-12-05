// Build step: renders the whole page to static HTML inside dist/index.html, adds schema.org
// JSON-LD and refreshes the sitemap date. The browser then hydrates the same markup.
// Runs after `vite build` (see the "build" script); needs no browser.
import { build } from 'vite';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const temp = resolve(root, '.prerender');
await build({
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: temp,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { manualChunks: undefined } },
  },
});

try {
  const server = await import(pathToFileURL(resolve(temp, 'entry-server.js')).href);
  const lastModifiedDate = server.profileUpdatedAt.slice(0, 10);
  const htmlPath = resolve(root, 'dist/index.html');
  let html = await readFile(htmlPath, 'utf8');
  const app = server.render();
  const json = JSON.stringify(server.structuredData()).replace(/</g, '\\u003c');
  if (!html.includes('<!--app-html-->') || !html.includes('<!--structured-data-->'))
    throw new Error('index.html is missing prerender placeholders');
  html = html
    .replace('<!--app-html-->', app)
    .replace('<!--structured-data-->', `<script type="application/ld+json">${json}</script>`);
  await writeFile(htmlPath, html);
  await writeFile(
    resolve(root, 'dist/sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://ivaylo.tech/</loc><lastmod>${lastModifiedDate}</lastmod></url></urlset>\n`,
  );
  console.log(`Prerendered ${(app.length / 1024).toFixed(0)} kB of HTML with structured data.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
