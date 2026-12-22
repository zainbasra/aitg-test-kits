// Engineer-verified. Based on the Playwright docs
import { test, expect } from '@playwright/test';
import { openStartPage } from './start-page';
import { logIn, addToCart } from './checkout-steps';

test('T2: postcode 1234 shows an error and places no order', async ({ page }) => {
  await openStartPage(page);
  await logIn(page);
  await addToCart(page, 'Mechanical keyboard');
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByRole('link', { name: 'Checkout' }).click();

  await page.getByLabel('Full name').fill('Demo User');
  await page.getByLabel('Email').fill('demo@aitg.test');
  await page.getByLabel('Phone').fill('5551234567');
  await page.getByLabel('Address').fill('1 Test Street');
  await page.getByLabel('Postcode').fill('1234');
  await page.getByLabel('Country').selectOption('United States');
  await page.getByLabel('I accept the practice terms').check();
  await page.getByRole('button', { name: 'Place order' }).click();

  // Check 1: the message
  await expect(page.getByText('Postcode must be 5 digits')).toBeVisible();
  // Check 2: no order is placed
  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  await page.getByRole('link', { name: 'Orders' }).click();
  await expect(page.getByText('No orders yet.')).toBeVisible();
});
