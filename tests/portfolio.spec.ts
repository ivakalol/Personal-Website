import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { resumePublication } from '../src/data/resumePublication';

test('all content, anchors, and supplied contact links are available', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/Ivaylo Chernev/);
  await expect(page.locator('main > section')).toHaveCount(8);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ivaylo Chernev');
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
    page.getByRole('article', { name: 'Instant Paste' }).getByRole('link', { name: /GitHub/ }),
  ).toHaveAttribute('href', 'https://github.com/ivakalol/instant-paste');
  await expect(
    page.getByRole('article', { name: 'Spendime' }).getByRole('link', { name: /Live App/ }),
  ).toHaveAttribute('href', 'https://spendime.ivaylo.tech');
  // No unconfirmed repository or stack is published for Spendime.
  await expect(
    page.getByRole('article', { name: 'Spendime' }).getByRole('link', { name: /GitHub/ }),
  ).toHaveCount(0);
  await expect(page.getByRole('article', { name: 'Spendime' }).locator('.tags')).toHaveCount(0);
  const spendime = page.getByRole('article', { name: 'Spendime' });
  await expect(spendime.locator('figcaption')).toContainText('dashboard shown with sample data');
  const spendimePreview = spendime.getByRole('img', { name: /Spendime homepage/ });
  await spendimePreview.scrollIntoViewIfNeeded();
  await expect(spendimePreview).toHaveJSProperty('naturalWidth', 1440);
  await expect(
    page.locator('#contact').getByRole('link', { name: 'ivaylo.s.chernev@gmail.com' }),
  ).toHaveAttribute('href', 'mailto:ivaylo.s.chernev@gmail.com');
  await expect(page.locator('#contact').getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/ivaylo-chernev-0b8ba51ab/',
  );
  const datamax = page.locator('#experience .career-entry').filter({ hasText: 'Datamax AD' });
  await expect(datamax).toContainText('Junior Developer');
  await expect(datamax).toContainText('Oct 2026 – Present');
  const hub = page.locator('#experience .career-entry').filter({ hasText: 'The Hub AUBG' });
  await expect(hub).toContainText('Head of Design');
  await expect(hub).toContainText('Previously Design & Development');
  await expect(page.locator('body')).not.toContainText(/\bVue\b/);
  // Visitor-facing copy carries no implementation or "to be confirmed" notes.
  await expect(page.locator('main')).not.toContainText(
    /once confirmed|same data|placeholder|TODO/i,
  );
  await page
    .getByRole('navigation', { name: 'Projects' })
    .getByRole('link', { name: /Spendime/ })
    .click();
  await expect(page).toHaveURL(/#project-spendime$/);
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
  await expect(page.locator('.skill-group')).toHaveCount(6);
  await expect(
    page.locator('#skills').getByRole('heading', { name: 'Programming languages' }),
  ).toBeVisible();
  await expect(page.locator('#skills li').filter({ hasText: /^React/ })).toContainText('basics');
  await expect(page.locator('#skills li').filter({ hasText: /^Database Systems/ })).toContainText(
    'coursework',
  );
  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.locator('.copy-status')).toHaveText('Email address copied.');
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
  await expect(menu.getByRole('link', { name: /Beyond the code/ })).toBeVisible();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Close navigation' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(menu.getByRole('link', { name: '07 Contact' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole('link', { name: '01 Projects' }).click();
  await expect(menu).toHaveCount(0);
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects')).toBeFocused();
});

test('reduced motion retains content without scroll animation or ambient movement', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: /ambient motion/ })).toHaveCount(0);
  await expect(page.locator('.hero-runway')).toHaveCSS('height', '0px');
  await expect(page.locator('.hero-stage')).toHaveCSS('position', 'absolute');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe(
    'auto',
  );
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(page.locator('#contact h2')).toBeVisible();
  await expect(page.locator('#top')).toHaveAttribute('data-scroll-progress', '0.000');
  // Project previews are already flat and readable.
  await expect(page.locator('.project-frame').first()).toHaveCSS('transform', 'none');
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
  await expect(page.locator('#resume')).toContainText('English (IELTS)');
  await expect(page.locator('#resume')).not.toContainText(/\bC2\b|\bC1\b/);
  const pdf = await page.request.get('/resume.pdf');
  if (resumePublication.status === 'ready') {
    expect(pdf.status()).toBe(200);
    expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
    const downloadEvent = page.waitForEvent('download');
    await page
      .locator('#resume .resume-actions')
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
    .getByRole('link', { name: /Technical skills/ })
    .click();
  await expect(page).toHaveURL(/#resume-skills$/);
});

test('fixed navigation stays accessible and follows the active section', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main navigation', exact: true });
  for (const name of ['Projects', 'Experience', 'Beyond the code']) {
    const link = nav.getByRole('link', { name, exact: true });
    await link.click();
    await expect(page.locator('.site-header')).toBeInViewport();
    await expect(link).toHaveAttribute('aria-current', 'location');
  }
});

test('WebGL-unavailable visitors retain artwork and essential content', async ({ page }) => {
  const graphicsRequests: string[] = [];
  page.on('request', (request) => {
    if (/\/assets\/(three|ContourScene)-/.test(request.url())) graphicsRequests.push(request.url());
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
  await expect(page.locator('.environment-fallback')).toHaveJSProperty('complete', true);
  await expect(page.locator('.environment')).toHaveAttribute('data-scene', 'artwork');
  await expect(page.locator('.environment-canvas')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /ambient motion/ })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'View Projects', exact: true })).toBeVisible();
  await expect(page.locator('main > section')).toHaveCount(8);
  await expect(page.getByRole('img', { name: /Ivaylo Chernev wearing a dark suit/ })).toBeVisible();
  expect(graphicsRequests).toEqual([]);
});

test('live environment can pause, survive scrolling, and recover to artwork on context loss', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.environment')).toHaveAttribute('data-scene', 'live', {
    timeout: 20_000,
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
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('canvas')).toHaveAttribute('data-instance', 'original');
  await page.getByRole('button', { name: 'Resume ambient motion' }).click();
  await page.locator('canvas').evaluate((canvas) => {
    if (canvas instanceof HTMLCanvasElement)
      canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
  });
  await expect(page.locator('.environment')).toHaveAttribute('data-scene', 'artwork');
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

for (const width of [320, 390, 768, 1024, 1280, 1440]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    for (const id of ['top', 'projects', 'experience', 'resume', 'contact']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      const sizes = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
      }));
      expect(sizes.content).toBeLessThanOrEqual(sizes.viewport);
    }
  });
}
