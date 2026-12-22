// Engineer-verified. Based on the Playwright docs
import { test, expect } from '@playwright/test';
import { openStartPage } from './start-page';
import { addToCart } from './checkout-steps';

test('T6: 4 Wireless mice ($100.00) ship free', async ({ page }) => {
  await openStartPage(page);
  await addToCart(page, 'Wireless mouse');
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByLabel('Quantity for Wireless mouse').fill('4');
  await page.getByLabel('Quantity for Wireless mouse').press('Enter');

  await expect(page.getByTestId('subtotal')).toHaveText('$100.00');
  await expect(page.getByTestId('shipping')).toHaveText('Free');
  await expect(page.getByTestId('total')).toHaveText('$100.00');
});
