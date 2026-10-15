import { test, expect } from '@playwright/test';
import { readFile, access } from 'node:fs/promises';
import { resumePublication } from '../src/data/resumePublication';

test('release contains runtime assets and preserves source-only originals locally', async ({
  page,
}) => {
  for (const name of ['IMG_5930.jpeg', 'Professional_NoBackground.png', 'layers.svg']) {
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
      ['.career-description', 15],
      ['.career-bullets li', 15],
      ['.career-dates', 13],
      ['.resume-skill-list dd', 15],
      ['.achievement-list p', 15],
      ['.project-case-body p', 16],
      ['.project-case-preview figcaption', 13],
      ['.personal-interests article > p:last-child', 16],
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
