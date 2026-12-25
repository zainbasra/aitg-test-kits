// Engineer-verified. Supplementary to T7: same comparison, but taken after any late content has had 2 s to appear.
import { test, expect } from '@playwright/test';
import { openStartPage } from './start-page';

test('T7 supplementary: product list 2 s after load', async ({ page }) => {
  await openStartPage(page);
  await expect(page.getByRole('heading', { name: 'Mechanical keyboard' })).toBeVisible();
  await page.waitForTimeout(2000);
  await expect(page).toHaveScreenshot('product-list-late.png');
});
