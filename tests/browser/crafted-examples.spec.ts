import { test, expect } from '@playwright/test';

test('release preview reacts to track selection and keeps state', async ({ page }) => {
  await page.goto('./#choices');
  await page.getByRole('button', { name: /Glasshouse/ }).click();
  await expect(page.getByRole('button', { name: /Glasshouse/ })).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button', { name: 'Start visual preview' }).click();
  await expect(page.getByRole('button', { name: 'Pause visual preview' })).toBeVisible();
  await expect(page.getByText('Visual preview only · no audio')).toBeVisible();
  await page.getByRole('button', { name: 'Creative workspace', exact: true }).click();
  await page.getByRole('button', { name: 'Music release', exact: true }).click();
  await expect(page.getByRole('button', { name: /Glasshouse/ })).toHaveAttribute('aria-pressed','true');
});

test('workspace filters projects and opens useful inline detail', async ({ page }) => {
  await page.goto('./#choices');
  await page.getByRole('button', { name: 'Creative workspace', exact: true }).click();
  await page.getByRole('button', { name: 'Branding', exact: true }).click();
  await expect(page.locator('.project-tile')).toHaveCount(2);
  await page.getByRole('button', { name: /Aesop House/ }).click();
  await expect(page.getByRole('heading', { name: 'Aesop House', exact: true })).toBeVisible();
  await expect(page.getByText('Packaging system')).toBeVisible();
  await expect(page.locator('.project-detail')).toBeFocused();
  expect(await page.locator('.project-detail').evaluate(el => {const r=el.getBoundingClientRect();return r.top < innerHeight && r.bottom > 0;})).toBe(true);
  await page.getByRole('button', { name: 'Close project details' }).click();
  await expect(page.getByRole('button', { name: /Aesop House/ })).toBeFocused();
});

test('sleeve illumination is visibly composited above artwork', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('./#choices');
  await page.addStyleTag({content:'.release-sleeve-light{transform:none!important;transition:none!important}'});
  const sleeve=page.locator('.release-sleeve-light');
  await sleeve.scrollIntoViewIfNeeded();
  await page.mouse.move(0,0);
  await page.waitForTimeout(400);
  const before=await sleeve.screenshot();
  await sleeve.hover();
  await expect.poll(()=>page.locator('.release-sleeve-light .spotlight-card__light').evaluate(el=>Number(getComputedStyle(el).opacity))).toBeGreaterThan(.1);
  expect(await page.locator('.release-sleeve-light .spotlight-card__light').evaluate(el=>getComputedStyle(el).zIndex)).toBe('5');
  expect((await sleeve.screenshot()).equals(before)).toBe(false);
});

test('ticket edition and save controls have real local state', async ({ page }) => {
  await page.goto('./#choices');
  await page.getByRole('button', { name: 'Event ticket', exact: true }).click();
  await page.getByRole('button', { name: 'After hours Sound & connection', exact: true }).click();
  await expect(page.locator('.ticket-pass')).toHaveAttribute('data-edition','after');
  await page.getByRole('button', { name: 'Save this event' }).click();
  await expect(page.getByRole('button', { name: 'Event saved' })).toHaveAttribute('aria-pressed','true');
  await expect(page.getByText('Saved for this visit. No booking or purchase.')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.setViewportSize({width:320,height:568});
  await page.getByRole('button', { name: 'Day session Ideas & conversations', exact: true }).click();
  expect(await page.locator('.ticket-pass-title h4').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
});
