const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page, request }) => { await request.post('/api/reset'); await page.goto('/'); });

test('buy one lamp', async ({ page }) => {
  await page.getByRole('listitem').filter({ hasText: 'Desk lamp' }).getByRole('button').click();
  await expect(page.getByTestId('total')).toHaveText('$60');
  await page.getByRole('button', { name: 'Check out' }).click();
  await expect(page.getByRole('status')).toHaveText('Thank you. Order #1');
});
test('two lamps get 10% off', async ({ page }) => {
  const add = page.getByRole('listitem').filter({ hasText: 'Desk lamp' }).getByRole('button');
  await add.click();
  await expect(page.getByTestId('total')).toHaveText('$60');
  await add.click();
  await expect(page.getByTestId('total')).toHaveText('$108');
});
test('empty cart shows a message', async ({ page }) => {
  await page.getByRole('button', { name: 'Check out' }).click();
  await expect(page.getByRole('status')).toHaveText('Your cart is empty');
});
