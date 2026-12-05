import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const scene = (page: Page) => page.locator('.environment-canvas canvas');

async function waitForLiveScene(page: Page) {
  await expect(page.locator('.environment')).toHaveAttribute('data-scene', 'live', {
    timeout: 20_000,
  });
}

async function sceneState(page: Page) {
  return page.locator('canvas').evaluate((canvas: HTMLCanvasElement) => ({
    y: Number(canvas.dataset.cameraY),
    z: Number(canvas.dataset.cameraZ),
    relief: Number(canvas.dataset.relief),
    light: Number(canvas.dataset.light),
    progress: Number(document.querySelector<HTMLElement>('#top')!.dataset.scrollProgress),
  }));
}

async function markerStrength(page: Page) {
  return page
    .locator('canvas')
    .evaluate((canvas: HTMLCanvasElement) => Number(canvas.dataset.markers));
}

async function scrollToRunway(page: Page, fraction: number) {
  const top = await page.evaluate((value) => {
    const hero = document.querySelector<HTMLElement>('#top')!;
    return Math.round((hero.offsetHeight - window.innerHeight) * value);
  }, fraction);
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top);
}

async function settledState(page: Page, fraction: number) {
  await expect
    .poll(async () => (await sceneState(page)).progress, { timeout: 8_000 })
    .toBeCloseTo(fraction, 1);
  await page.waitForTimeout(500);
  return sceneState(page);
}

test('scroll rises over the terrain, flattens it into a map, and reverses cleanly', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await waitForLiveScene(page);
  await page.getByRole('button', { name: 'Pause ambient motion' }).click();
  await expect(page.locator('canvas')).toHaveCount(1);
  const states = [await settledState(page, 0)];
  for (const fraction of [0.25, 0.5, 0.75, 1]) {
    await scrollToRunway(page, fraction);
    states.push(await settledState(page, fraction));
    // Header and the reading layer stay usable at every intermediate state.
    await expect(page.locator('.site-header')).toBeInViewport();
  }
  for (let index = 1; index < states.length; index++) {
    expect(states[index].y).toBeGreaterThan(states[index - 1].y);
    expect(states[index].relief).toBeLessThanOrEqual(states[index - 1].relief);
  }
  expect(states[0].relief).toBe(1);
  expect(states.at(-1)!.relief).toBeLessThan(0.3);
  expect(states.at(-1)!.y - states[0].y).toBeGreaterThan(10);
  // Project survey markers on the map reach full strength once the view is a plan.
  expect(await markerStrength(page)).toBeGreaterThan(0.95);
  // The first project is already entering the viewport when the map resolves.
  const firstProjectTop = await page
    .locator('#project-instant-paste')
    .evaluate((el) => el.getBoundingClientRect().top);
  expect(firstProjectTop).toBeLessThan(900);

  await scrollToRunway(page, 0);
  const reversed = await settledState(page, 0);
  expect(reversed.y).toBeCloseTo(states[0].y, 1);
  expect(reversed.relief).toBe(1);
  expect(await markerStrength(page)).toBeLessThan(0.4);
});

test('foreground parallax moves the name and portrait but never the controls', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await waitForLiveScene(page);
  const portraitTransform = () =>
    page.locator('.hero-portrait').evaluate((el) => getComputedStyle(el).transform);
  const before = await portraitTransform();
  await scrollToRunway(page, 0.3);
  await settledState(page, 0.3);
  expect(await portraitTransform()).not.toBe(before);
  const actions = page.locator('.hero-actions');
  await expect(actions).toHaveCSS('transform', 'none');
  await expect(actions).toHaveCSS('opacity', '1');
  await expect(page.getByRole('link', { name: 'View Projects', exact: true })).toBeInViewport();
  await page.getByRole('link', { name: 'View Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
});

test('pointer response stays in the background and pause freezes it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await waitForLiveScene(page);
  const portrait = await page.locator('.hero-portrait').boundingBox();
  const intro = await page.locator('.hero-intro').boundingBox();
  await page.mouse.move(720, 450);
  await page.waitForTimeout(800);
  const centre = await sceneState(page);
  await page.mouse.move(1400, 450, { steps: 6 });
  await expect
    .poll(async () => (await sceneState(page)).light, { timeout: 8_000 })
    .toBeGreaterThan(centre.light + 0.15);
  expect(await page.locator('.hero-portrait').boundingBox()).toEqual(portrait);
  expect(await page.locator('.hero-intro').boundingBox()).toEqual(intro);

  await page.getByRole('button', { name: 'Pause ambient motion' }).click();
  await page.waitForTimeout(300);
  const paused = await sceneState(page);
  await page.mouse.move(40, 450, { steps: 6 });
  await page.waitForTimeout(800);
  expect((await sceneState(page)).light).toBeCloseTo(paused.light, 2);
});

test('project previews lift off the map and settle for focus and direct navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const frame = page.locator('.project--paste .project-frame');
  const firstProject = page.locator('#project-instant-paste');
  // Partly scrolled into view: the preview is still tilted back on the map plane.
  await page.evaluate(() => {
    const target = document.querySelector<HTMLElement>('#project-instant-paste')!;
    window.scrollTo({
      top: target.getBoundingClientRect().top + scrollY - innerHeight * 0.82,
      behavior: 'instant',
    });
  });
  await expect.poll(() => frame.evaluate((el) => getComputedStyle(el).transform)).not.toBe('none');
  const tilted = await frame.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m22);
  expect(tilted).toBeLessThan(0.9);
  // Copy and actions are outside the animated layer.
  await expect(firstProject.locator('.project-info')).toHaveCSS('transform', 'none');
  await firstProject.getByRole('link', { name: /Live App/ }).focus();
  await expect(frame).toHaveCSS('transform', 'none');
  await page.goto('/#projects');
  await expect(page.locator('#projects')).toHaveClass(/projects--settled/);
  await expect(page.locator('.project-frame').first()).toHaveCSS('transform', 'none');
});

test('resizing across breakpoints keeps one scene and usable project links', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await waitForLiveScene(page);
  for (const [width, height] of [
    [390, 844],
    [1024, 768],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(400);
    await expect(page.locator('canvas')).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'View Projects', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
  }
  await expect(
    page.getByRole('article', { name: 'Spendime' }).getByRole('link', { name: /Live App/ }),
  ).toHaveAttribute('href', 'https://spendime.ivaylo.tech');
  await expect(scene(page)).toHaveCount(1);
});

test('mobile scroll evolves the scene without a sticky hold', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await waitForLiveScene(page);
  await expect(page.locator('.hero-runway')).toHaveCSS('height', '0px');
  const start = await sceneState(page);
  await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
  await expect
    .poll(async () => (await sceneState(page)).y, { timeout: 8_000 })
    .toBeGreaterThan(start.y + 1);
});

test('intermediate Hero state passes automated accessibility checks', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await waitForLiveScene(page);
  await scrollToRunway(page, 0.5);
  await settledState(page, 0.5);
  const results = await new AxeBuilder({ page })
    .include('#top')
    .withTags(['wcag2a', 'wcag2aa'])
    .disableRules(['color-contrast']) // text sits over a live WebGL canvas axe cannot sample
    .analyze();
  expect(results.violations).toEqual([]);
});
