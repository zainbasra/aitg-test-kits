const { test, expect } = require('@playwright/test');

const url = process.env.CARD || '/?noise=banner,clock';

test('pricing card looks right', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByTestId('banner')).toBeVisible();
  await expect(page.locator('.card')).toHaveScreenshot('card.png', {
    threshold: 0.04,
    mask: [page.getByTestId('clock')],
  });
});
