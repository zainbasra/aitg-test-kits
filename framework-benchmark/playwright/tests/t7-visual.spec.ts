// Engineer-verified. Based on the Playwright docs (built-in visual comparisons, default thresholds)
import { test, expect } from '@playwright/test';
import { openStartPage } from './start-page';

test('T7: product list looks the same as the baseline', async ({ page }) => {
  await openStartPage(page);
  await expect(page.getByRole('heading', { name: 'Mechanical keyboard' })).toBeVisible();
  await expect(page).toHaveScreenshot('product-list.png');
});
