import { readFile, stat, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const output = resolve('dist');
const html = await readFile(resolve(output, 'index.html'), 'utf8');
const required = [
  'CNAME',
  '.nojekyll',
  'favicon.svg',
  'robots.txt',
  'sitemap.xml',
  'images/hero-contours.webp',
  'images/map-contours.svg',
  'images/social-cover.png',
  'images/portrait-480.webp',
  'images/portrait-960.webp',
  'images/portrait-1280.webp',
  'images/instant-paste-preview.webp',
  'images/spendime-landing.webp',
];
for (const name of required) await access(resolve(output, name));
// Prerendered content and structured data must be in the static HTML for search engines.
if (html.includes('<!--app-html-->') || html.includes('<!--structured-data-->'))
  throw new Error('index.html was not prerendered');
for (const text of ['Ivaylo', 'Chernev', 'Instant Paste', 'Spendime', 'application/ld+json'])
  if (!html.includes(text)) throw new Error(`Prerendered HTML is missing: ${text}`);
if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) throw new Error('Expected exactly one <h1>');
if ((await readFile(resolve(output, 'CNAME'), 'utf8')).trim() !== 'ivaylo.tech')
  throw new Error('Wrong production domain');
for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"?]+)"/g))
  await access(resolve(output, `.${match[1]}`));
for (const name of [
  'images/IMG_5930.jpeg',
  'images/Professional_NoBackground.png',
  'images/layers.svg',
  'images/hero-environment.svg',
  '.qa',
  'tests',
]) {
  if (await stat(resolve(output, name)).catch(() => undefined))
    throw new Error(`Non-runtime asset in release: ${name}`);
}
const pdf = await readFile(resolve(output, 'resume.pdf')).catch(() => undefined);
if (pdf) {
  const source = await readFile('public/resume.pdf');
  if (
    pdf.subarray(0, 5).toString() !== '%PDF-' ||
    createHash('sha256').update(pdf).digest('hex') !==
      createHash('sha256').update(source).digest('hex')
  )
    throw new Error('Published CV is not the supplied PDF');
}
console.log(`Release output validated. CV PDF ${pdf ? 'included' : 'withheld or unavailable'}.`);
