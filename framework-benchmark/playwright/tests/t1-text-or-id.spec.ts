// Extra check, not part of the scored benchmark: the Add to cart button is found by its text or by its test id.
import { test, expect } from '@playwright/test';
import { openStartPage } from './start-page';

test('T1 with text or test id: log in, buy the Mechanical keyboard, get an order number', async ({ page }) => {
  await openStartPage(page);

  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByLabel('Email').fill('demo@aitg.test');
  await page.getByLabel('Password').fill('Demo123!');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByText('Demo User')).toBeVisible();

  const card = page.getByRole('article')
    .filter({ has: page.getByRole('link', { name: 'Mechanical keyboard' }) });
  await card.getByRole('button', { name: 'Add to cart' })
    .or(card.getByTestId('add-to-cart'))
    .click();

  await page.getByRole('link', { name: 'Cart' }).click();
  await expect(page.getByRole('cell', { name: 'Mechanical keyboard', exact: true })).toBeVisible();
  await expect(page.getByTestId('total')).toHaveText('$56.00');

  await page.getByRole('link', { name: 'Checkout' }).click();
  await page.getByLabel('Full name').fill('Demo User');
  await page.getByLabel('Email').fill('demo@aitg.test');
  await page.getByLabel('Phone').fill('5551234567');
  await page.getByLabel('Address').fill('1 Test Street');
  await page.getByLabel('Postcode').fill('12345');
  await page.getByLabel('Country').selectOption('United States');
  await page.getByLabel('I accept the practice terms').check();
  await page.getByRole('button', { name: 'Place order' }).click();

  await expect(page.getByRole('heading', { name: 'Thank you, your order is placed' })).toBeVisible();
  await expect(page.getByTestId('order-id')).toHaveText(/\S+/);
});
