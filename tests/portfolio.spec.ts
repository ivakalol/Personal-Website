import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { resumePublication } from '../src/data/resumePublication';

test('all content, anchors, and supplied contact links are available', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/Ivaylo Chernev/);
  await expect(page.locator('main > section')).toHaveCount(8);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('IVAYLOCHERNEV.');
  const portrait = page.getByRole('img', { name: /Ivaylo Chernev wearing a dark suit/ });
  await expect(portrait).toBeVisible();
  await expect(portrait).toHaveJSProperty('complete', true);
  expect(await portrait.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(
    0,
  );
  for (const id of ['about', 'experience', 'projects', 'skills', 'resume', 'interests', 'contact'])
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  const brokenAnchors = await page
    .locator('a[href^="#"]')
    .evaluateAll((anchors) =>
      anchors
        .map((anchor) => anchor.getAttribute('href')!)
        .filter((href) => href.length > 1 && !document.getElementById(href.slice(1))),
    );
  expect(brokenAnchors).toEqual([]);
  await expect(
    page.getByRole('article', { name: 'Instant Paste' }).getByRole('link', { name: /Live App/ }),
  ).toHaveAttribute('href', 'https://paste.ivaylo.tech');
  await expect(
    page.getByRole('article', { name: 'Spendime' }).getByRole('link', { name: /Live App/ }),
  ).toHaveAttribute('href', 'https://spendime.ivaylo.tech');
  await expect(
    page.locator('#contact').getByRole('link', { name: 'ivaylo.s.chernev@gmail.com', exact: true }),
  ).toHaveAttribute('href', 'mailto:ivaylo.s.chernev@gmail.com');
  await expect(page.getByRole('link', { name: 'LinkedIn', exact: false })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/ivaylo-chernev-0b8ba51ab/',
  );
  await expect(page.locator('#experience .pending-record')).toContainText('Datamax AD');
  await page.getByRole('link', { name: 'View Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  expect(errors).toEqual([]);
});

test('categorized skills preserve qualifications and email copy works', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await expect(page.locator('.technical-category')).toHaveCount(6);
  await expect(
    page.locator('#skills').getByRole('heading', { name: 'Programming languages' }),
  ).toBeVisible();
  await expect(page.locator('#skills li').filter({ hasText: /^React/ })).toContainText('basics');
  await page.getByRole('button', { name: 'Copy email address' }).click();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'ivaylo.s.chernev@gmail.com',
  );
});

test('mobile navigation contains focus, closes on Escape, and follows links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open navigation' });
  await toggle.click();
  const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('link', { name: '01 Projects' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Close navigation' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(menu.getByRole('link', { name: '07 Beyond the code' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole('link', { name: '01 Projects' }).click();
  await expect(menu).toHaveCount(0);
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects')).toBeFocused();
});

test('reduced motion retains content without ambient movement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Pause ambient motion' })).toHaveCount(0);
  await expect(page.locator('.hero-stage')).toHaveCSS('position', 'relative');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe(
    'auto',
  );
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(page.locator('#contact h2')).toBeVisible();
  await expect(page.locator('#top')).toHaveAttribute('data-scroll-progress', '0');
});

test('Hero scroll drives one background environment while preserving navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.locator('.environment-stage')).toHaveClass(/environment-stage--ready/, {
    timeout: 15_000,
  });
  await page.getByRole('button', { name: 'Pause ambient motion' }).click();
  await expect(page.locator('canvas')).toHaveCount(1);
  await page.evaluate(() => window.scrollTo({ top: 240, behavior: 'instant' }));
  await expect
    .poll(async () => Number(await page.locator('#top').getAttribute('data-scroll-progress')))
    .toBeGreaterThan(0.4);
  await expect(page.getByRole('link', { name: 'View Projects', exact: true })).toBeInViewport();
  await expect(page.locator('.site-header')).toBeInViewport();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect
    .poll(async () => Number(await page.locator('#top').getAttribute('data-scroll-progress')))
    .toBeLessThan(0.02);
  await page.getByRole('link', { name: 'View Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
});

test('resume reuses career data and only publishes a reviewed PDF', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('link', { name: 'View Resume', exact: true }).click();
  await expect(page).toHaveURL(/#resume$/);
  await expect(page.locator('#resume h3')).toContainText([
    'Professional summary',
    'Professional experience',
    'Education',
    'Technical skills',
    'Leadership & achievements',
  ]);
  const experienceOrganizations = await page
    .locator('#experience .career-entry h4')
    .allTextContents();
  const resumeOrganizations = await page.locator('#resume .career-entry h4').allTextContents();
  expect(resumeOrganizations.sort()).toEqual(experienceOrganizations.sort());
  const pdf = await page.request.get('/resume.pdf');
  if (resumePublication.status === 'ready') {
    expect(pdf.status()).toBe(200);
    expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
    const downloadEvent = page.waitForEvent('download');
    await page
      .locator('#resume .resume-section-actions')
      .getByRole('link', { name: /Download CV/ })
      .click();
    expect((await downloadEvent).suggestedFilename()).toBe('Ivaylo-Chernev-CV.pdf');
  } else {
    expect((await pdf.body()).subarray(0, 5).toString()).not.toBe('%PDF-');
    await expect(page.locator('a[href="/resume.pdf"]')).toHaveCount(0);
    await expect(page.locator('.resume-unavailable')).toContainText('being updated');
  }
  await page
    .getByRole('navigation', { name: 'Resume contents' })
    .getByRole('link', { name: 'Technical skills' })
    .click();
  await expect(page).toHaveURL(/#resume-skills$/);
});

test('sticky navigation stays accessible and follows the active section', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const projects = page
    .getByRole('navigation', { name: 'Main navigation', exact: true })
    .getByRole('link', { name: 'Projects', exact: true });
  await projects.click();
  await expect(page.locator('.site-header')).toBeInViewport();
  await expect(projects).toHaveAttribute('aria-current', 'location');
});

test('WebGL-unavailable visitors retain artwork and essential content', async ({ page }) => {
  const graphicsRequests: string[] = [];
  page.on('request', (request) => {
    if (/\/assets\/three-/.test(request.url())) graphicsRequests.push(request.url());
  });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (type.startsWith('webgl') || type === 'experimental-webgl') return null;
      return Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });
  await page.goto('/');
  await expect(page.locator('.environment-fallback')).toBeVisible();
  await expect(page.locator('.environment-stage')).not.toHaveClass(/environment-stage--ready/);
  await expect(page.locator('.environment-canvas')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Pause ambient motion' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'View Projects', exact: true })).toBeVisible();
  await expect(page.locator('main > section')).toHaveCount(8);
  await expect(page.getByRole('img', { name: /Ivaylo Chernev wearing a dark suit/ })).toBeVisible();
  expect(graphicsRequests).toEqual([]);
});

test('live environment can pause, survive scrolling, and recover to artwork on context loss', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.environment-stage')).toHaveClass(/environment-stage--ready/, {
    timeout: 15_000,
  });
  await page.getByRole('button', { name: 'Pause ambient motion' }).click();
  await expect(page.getByRole('button', { name: 'Resume ambient motion' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page
    .locator('canvas')
    .evaluate((canvas) => canvas.setAttribute('data-instance', 'original'));
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.locator('#top').scrollIntoViewIfNeeded();
  await expect(page.locator('canvas')).toHaveAttribute('data-instance', 'original');
  await page.getByRole('button', { name: 'Resume ambient motion' }).click();
  await page.locator('canvas').evaluate((canvas) => {
    if (canvas instanceof HTMLCanvasElement) {
      canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
    }
  });
  await expect(page.locator('.environment-stage')).not.toHaveClass(/environment-stage--ready/);
  await expect(page.locator('.environment-fallback')).toHaveCSS('opacity', '1');
  await expect(page.getByRole('button', { name: /ambient motion/ })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'View Projects', exact: true })).toBeVisible();
});

for (const width of [1440, 390]) {
  test(`automated accessibility scan at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
    if (width === 390) {
      await page.getByRole('button', { name: 'Open navigation' }).click();
      const menuResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(menuResults.violations).toEqual([]);
    }
  });
}

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await page.locator('#contact').scrollIntoViewIfNeeded();
    const sizes = await page.evaluate(() => ({
      content: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    }));
    expect(sizes.content).toBeLessThanOrEqual(sizes.viewport);
  });
}
