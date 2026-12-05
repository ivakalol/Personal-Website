import { test, expect } from '@playwright/test';
import { readFile, access } from 'node:fs/promises';
import { resumePublication } from '../src/data/resumePublication';

test('release contains runtime assets and preserves source-only originals locally', async ({
  page,
}) => {
  for (const name of [
    'IMG_5930.jpeg',
    'Professional_NoBackground.png',
    'layers.svg',
    'hero-environment.svg',
  ]) {
    await expect(access(`public/images/${name}`)).resolves.toBeUndefined();
    await expect(access(`dist/images/${name}`)).rejects.toThrow();
  }
  expect((await readFile('public/resume.pdf')).subarray(0, 5).toString()).toBe('%PDF-');
  if (resumePublication.status !== 'ready')
    await expect(access('dist/resume.pdf')).rejects.toThrow();
  const errors: string[] = [];
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  for (const section of ['projects', 'interests', 'contact'])
    await page.locator(`#${section}`).scrollIntoViewIfNeeded();
  await expect(page.locator('#interests img,#interests video')).toHaveCount(0);
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 768, 1440]) {
  test(`reading text and labels remain legible at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    for (const [selector, min] of [
      ['.hero-summary', 16],
      ['.hero-facts dd', 15],
      ['.career-description', 15],
      ['.career-bullets li', 15],
      ['.career-dates', 13],
      ['.tags li', 13],
      ['.resume-skill-list dd', 15],
      ['.achievement-list p', 15],
      ['.project-description', 16],
      ['.project-caption', 13],
      ['.skill-group li', 15],
      ['.interest-description', 16],
      ['.section-rule', 13],
    ] as const) {
      const sizes = await page
        .locator(selector)
        .evaluateAll((elements) => elements.map((el) => parseFloat(getComputedStyle(el).fontSize)));
      expect(sizes.length).toBeGreaterThan(0);
      for (const size of sizes) expect(size).toBeGreaterThanOrEqual(min);
    }
    await page.locator('#resume').scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
  });
}

test('coursework disclosures and back-to-top remain keyboard operable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const details = page.locator('.coursework').first();
  await details.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(details).toHaveAttribute('open', '');
  await expect(details.locator('li').first()).toBeVisible();
  await page.locator('.back-top').click();
  await expect(page).toHaveURL(/#top$/);
  await expect(page.locator('#hero-title')).toBeInViewport();
});

test('static fallback artwork and map textures are served', async ({ page }) => {
  for (const asset of ['/images/hero-contours.webp', '/images/map-contours.svg']) {
    const response = await page.request.get(asset);
    expect(response.status()).toBe(200);
  }
});

test('search engines receive prerendered content and structured data', async ({
  page,
  request,
}) => {
  const html = await (await request.get('/')).text();
  expect(html).toContain('<h1 id="hero-title"');
  for (const text of ['Instant Paste', 'Spendime', 'Datamax AD', 'American University in Bulgaria'])
    expect(html).toContain(text);
  const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
  const graph = JSON.parse(json!)['@graph'] as {
    '@type': string;
    name?: string;
    sameAs?: string[];
    dateModified?: string;
  }[];
  const person = graph.find((node) => node['@type'] === 'Person')!;
  expect(person.name).toBe('Ivaylo Chernev');
  expect(person.sameAs).toContain('https://github.com/ivakalol');
  expect(
    graph.filter((node) => node['@type'] === 'SoftwareApplication').map((node) => node.name),
  ).toEqual(['Instant Paste', 'Spendime']);
  const dateModified = graph.find((node) => node['@type'] === 'ProfilePage')?.dateModified ?? '';
  expect(dateModified).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/);
  expect(Number.isFinite(Date.parse(dateModified))).toBe(true);
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain(`<lastmod>${dateModified.slice(0, 10)}</lastmod>`);
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Ivaylo Chernev');
  expect(errors.filter((text) => /hydrat/i.test(text))).toEqual([]);
});
