import { test, expect } from '@playwright/test';

test('native scroll transforms bad design into good design and back', async ({ page }, testInfo) => {
  await page.goto('./');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  expect(await page.evaluate(() => document.documentElement.scrollHeight > innerHeight * 3)).toBe(true);
  const story = page.locator('#design-story');
  await expect(story).toBeAttached();
  const scrollToProgress = async (progress: number) => page.evaluate(progress => {
    const element = document.querySelector('#design-story')!;
    const box = element.getBoundingClientRect();
    scrollTo({ top: scrollY + box.top + (box.height - innerHeight) * progress, behavior: 'instant' });
  }, progress);
  await scrollToProgress(0.05);
  await expect(story).toHaveAttribute('data-design', 'bad');
  const before = await page.locator('.transform-art > .transform-preview').evaluate(el => getComputedStyle(el).transform);
  await scrollToProgress(0.95);
  await expect(story).toHaveAttribute('data-design', 'good');
  await expect(page.locator('.landing')).toHaveAttribute('data-tone', 'green');
  expect(await page.locator('.transform-art > .transform-preview').evaluate(el => getComputedStyle(el).transform)).not.toBe(before);
  await page.waitForTimeout(1000);
  await page.screenshot({path:`test-results/${testInfo.project.name}-good-design.png`});
  await scrollToProgress(0.05);
  await expect(story).toHaveAttribute('data-design', 'bad');
  await expect(page.locator('.landing')).toHaveAttribute('data-tone', 'red');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('reduced motion presents both comparison states without sticky choreography', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./#design-story');
  await expect(page.locator('.static-comparison').getByText('Bad design', { exact: true })).toBeVisible();
  await expect(page.locator('.static-comparison').getByText('Good design', { exact: true })).toBeVisible();
  await expect(page.locator('.living-field')).toHaveCount(0);
  expect(await page.locator('.transform-sticky').evaluate(el => getComputedStyle(el).position)).not.toBe('sticky');
  expect(await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length)).toBe(0);
  await expect(page.locator('.static-comparison .static-bad .preview-noise')).toBeVisible();
  await expect(page.locator('.static-comparison .static-good .transform-preview')).toBeVisible();
});

test('atmosphere pause stops authored continuous animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('./');
  await page.getByRole('button', { name: 'Pause atmosphere' }).click();
  await page.getByRole('button', { name: 'Creative workspace', exact: true }).click();
  expect(await page.locator('.crafted-stage > div:not([hidden])').evaluate(el => getComputedStyle(el).filter)).toBe('none');
  await expect(page.locator('.living-field')).toHaveCount(0);
  expect(await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length)).toBe(0);
  await page.getByRole('button', { name: 'Play atmosphere' }).click();
  await expect(page.locator('.living-field')).toHaveCount(1);
});

test('comparison stays legible on narrow and short screens', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({width:320,height:568});
  await page.goto('./#design-story');
  const preview = page.locator('.static-good');
  const header = await preview.locator('.preview-top').boundingBox();
  const intro = await preview.locator('.preview-type > span').first().boundingBox();
  expect(intro!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({width:667,height:375});
  await page.locator('#design-story').scrollIntoViewIfNeeded();
  const container = await page.locator('.transform-sticky').boundingBox();
  const heading = await page.locator('#design-title').boundingBox();
  expect(heading!.y).toBeGreaterThanOrEqual(container!.y);
});
