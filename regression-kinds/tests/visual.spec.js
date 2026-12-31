const { test, expect } = require('@playwright/test');

test('start page', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(2);
  await expect(page).toHaveScreenshot('start.png');
});
test('product row', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('listitem').first()).toHaveScreenshot('row.png');
});
test('phone width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(2);
  await expect(page).toHaveScreenshot('phone.png');
});
