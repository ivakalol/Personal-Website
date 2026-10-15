import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('scroll dollies through the gallery, separates its structure, and reverses cleanly', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.locator('.environment-stage')).toHaveClass(/environment-stage--ready/, {
    timeout: 15_000,
  });
  await page.getByRole('button', { name: 'Pause ambient motion' }).click();
  const canvas = page.locator('canvas');
  const initialZ = Number(await canvas.getAttribute('data-camera-z'));
  const positions: number[] = [];
  for (const top of [180, 350, 550]) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), top);
    await expect
      .poll(async () => Number(await canvas.getAttribute('data-camera-z')))
      .toBeLessThan(initialZ - 1);
    // Wait for scrub smoothing before sampling the three distinct camera positions.
    await page.waitForTimeout(900);
    positions.push(Number(await canvas.getAttribute('data-camera-z')));
  }
  expect(positions[0]).toBeGreaterThan(positions[1]);
  expect(positions[1]).toBeGreaterThan(positions[2]);
  expect(initialZ - positions[2]).toBeGreaterThan(8);
  expect(Number(await canvas.getAttribute('data-portal-opening'))).toBeGreaterThan(0.98);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect
    .poll(async () => Number(await canvas.getAttribute('data-camera-z')))
    .toBeGreaterThan(initialZ - 0.05);
  await expect(page.getByRole('link', { name: 'View Projects', exact: true })).toBeInViewport();
});

test('both application browsers have independent spatial entrances and stable actions', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  for (const name of ['Instant Paste', 'Spendime']) {
    const article = page.getByRole('article', { name });
    const figure = article.locator('.project-case-preview');
    const top = await figure.evaluate((el) => el.getBoundingClientRect().top + scrollY);
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), top - 800);
    await expect
      .poll(async () =>
        Number(
          await article.evaluate((el) =>
            getComputedStyle(el).getPropertyValue('--project-progress'),
          ),
        ),
      )
      .toBeGreaterThan(0.1);
    await expect(article.locator('.project-preview-depth')).not.toHaveCSS(
      'transform',
      'matrix(1, 0, 0, 1, 0, 0)',
    );
    await article.getByRole('link', { name: /Live App/ }).click({ trial: true });
    await expect(article.locator('.project-case-body')).toHaveCSS('transform', 'none');
  }
});

for (const [width, height] of [
  [1440, 1000],
  [390, 844],
]) {
  test(`cinematic handoff and intermediate project states at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    await expect(page.locator('.environment-stage')).toHaveClass(/environment-stage--ready/, {
      timeout: 15_000,
    });
    await expect(page.locator('main > section').nth(1)).toHaveAttribute('id', 'projects');
    await page.getByRole('button', { name: 'Pause ambient motion' }).click();
    const preview = page.locator('.project-case:first-child .project-preview-depth');
    const section = page.locator('#projects');
    const first = page.getByRole('article', { name: 'Instant Paste' });
    const previewTop = await preview.evaluate((el) => el.getBoundingClientRect().top + scrollY);
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: 'instant' }),
      previewTop - height + 210,
    );
    await expect
      .poll(async () =>
        Number(
          await section.evaluate((el) =>
            getComputedStyle(el).getPropertyValue('--project-arrival'),
          ),
        ),
      )
      .toBeGreaterThan(0.1);
    const entering = await preview.evaluate((el) => getComputedStyle(el).transform);
    expect(entering).toContain('matrix3d');
    await expect(preview).toBeInViewport();
    await expect(page.locator('.site-header')).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: 'instant' }),
      previewTop - height * 0.18,
    );
    await expect
      .poll(async () =>
        Number(
          await section.evaluate((el) =>
            getComputedStyle(el).getPropertyValue('--project-arrival'),
          ),
        ),
      )
      .toBeGreaterThan(0.98);
    await expect(preview).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
    await expect(first.getByRole('link', { name: /Live App/ })).toHaveAttribute(
      'href',
      'https://paste.ivaylo.tech',
    );
    // Trial clicks exercise actionability without launching the external application.
    await first.getByRole('link', { name: /Live App/ }).click({ trial: true });
    await expect(page.locator('canvas')).toHaveCount(1);
    expect(errors).toEqual([]);
  });
}

test('project anchor, keyboard focus, and reduced motion bypass the entrance', async ({ page }) => {
  await page.goto('/#projects');
  const preview = page.locator('.project-case:first-child .project-preview-depth');
  await expect(preview).toHaveCSS('transform', 'none');
  await expect(page.locator('#projects-title')).toBeInViewport();
  await page.goto('/');
  const previewLink = preview.getByRole('link');
  await previewLink.focus();
  await expect(previewLink).toBeFocused();
  await expect(preview).toHaveCSS('transform', 'none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(preview).toHaveCSS('transform', 'none');
  await expect(page.locator('#projects')).toHaveCSS('--project-arrival', '1');
  await expect(page.locator('.hero-stage')).toHaveCSS('position', 'relative');
});

test('resize across mobile breakpoint retains one scene and usable project links', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.locator('.environment-stage')).toHaveClass(/environment-stage--ready/, {
    timeout: 15_000,
  });
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.hero-stage')).toHaveCSS('position', 'relative');
  await expect(page.locator('canvas')).toHaveCount(1);
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: '01 Projects' })
    .click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('.project-case:first-child .project-preview-depth')).toHaveCSS(
    'transform',
    'none',
  );
  await page
    .getByRole('article', { name: 'Instant Paste' })
    .getByRole('link', { name: /Live App/ })
    .click({ trial: true });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('pointer response leaves reading content still and ambient pause freezes the scene', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.addInitScript(() => {
    const state = { draws: 0 };
    Object.defineProperty(window, '__qaWebglDraws', { get: () => state.draws });
    const drawElements = WebGL2RenderingContext.prototype.drawElements;
    WebGL2RenderingContext.prototype.drawElements = function (...args) {
      state.draws++;
      return Reflect.apply(drawElements, this, args);
    };
    const drawArrays = WebGL2RenderingContext.prototype.drawArrays;
    WebGL2RenderingContext.prototype.drawArrays = function (...args) {
      state.draws++;
      return Reflect.apply(drawArrays, this, args);
    };
  });
  await page.goto('/');
  await expect(page.locator('.environment-stage')).toHaveClass(/environment-stage--ready/, {
    timeout: 15_000,
  });
  await expect(page.locator('#hero-title')).toHaveCSS('opacity', '1');
  const readingBounds = await page.locator('.hero-copy').boundingBox();
  await page.getByRole('button', { name: 'Pause ambient motion' }).click();
  const canvas = page.locator('canvas');
  await page.waitForTimeout(250); // Let the final demand-rendered frame settle after pausing.
  const pausedDraws = await page.evaluate(() => Reflect.get(window, '__qaWebglDraws'));
  const still = await canvas.screenshot();
  await page.mouse.move(100, 400);
  await page.mouse.move(1350, 650);
  await page.waitForTimeout(250); // Observe several frame intervals while paused.
  expect(await page.evaluate(() => Reflect.get(window, '__qaWebglDraws'))).toBe(pausedDraws);
  await page.getByRole('button', { name: 'Resume ambient motion' }).click();
  await page.mouse.move(100, 350);
  await page.waitForTimeout(650); // Allow the damped camera to reach the new pointer position.
  expect((await canvas.screenshot()).equals(still)).toBe(false);
  expect(await page.locator('.hero-copy').boundingBox()).toEqual(readingBounds);
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250); // Allow the intersection observer and final demand frame to finish.
  const offscreenDraws = await page.evaluate(() => Reflect.get(window, '__qaWebglDraws'));
  await page.waitForTimeout(250);
  expect(await page.evaluate(() => Reflect.get(window, '__qaWebglDraws'))).toBe(offscreenDraws);
});

test('intermediate Hero exit maintains automated accessibility checks', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo({ top: 570, behavior: 'instant' }));
  await expect
    .poll(async () => Number(await page.locator('#top').getAttribute('data-scroll-progress')))
    .toBeGreaterThan(0.95);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});
