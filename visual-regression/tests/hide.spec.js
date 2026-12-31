const { test, expect } = require('@playwright/test');
const path = require('path');

test('card with a style file', async ({ page }) => {
  await page.goto('/?noise=js,clock,picture');
  await expect(page.locator('.card')).toHaveScreenshot('hidden.webp', {
    stylePath: path.join(__dirname, 'hide.css'),
  });
});
