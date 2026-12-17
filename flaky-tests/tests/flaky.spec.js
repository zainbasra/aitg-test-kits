// AITG flaky-tests kit: the three tests used on /flaky-tests/ (30 Nov 2026).
// Each test checks the same thing: 12 product cards are on the products page.
// Only the way each test WAITS is different.
const { test, expect } = require('@playwright/test');
const FLAKY = process.env.FLAKY === '1' ? '?flaky=1' : '?flaky=0';

test.beforeEach(async ({ page }) => {
  await page.goto('/shop/index.html' + FLAKY);
});

test('A hard wait 1s then count', async ({ page }) => {
  await page.waitForTimeout(1000);
  expect(await page.getByTestId('product-card').count()).toBe(12);
});

test('B web-first assertion, 2s timeout', async ({ page }) => {
  await expect(page.getByTestId('product-card')).toHaveCount(12, { timeout: 2000 });
});

test('C web-first assertion, default 5s timeout', async ({ page }) => {
  await expect(page.getByTestId('product-card')).toHaveCount(12);
});
