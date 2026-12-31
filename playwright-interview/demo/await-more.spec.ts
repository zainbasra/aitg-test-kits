import { test, expect } from './fixtures';
test('a correct slow check, no await', async ({ shopPage }) => {
  expect(shopPage.getByRole('listitem')).toHaveCount(3);
});
test('b promise is always true', async ({ shopPage }) => {
  expect(shopPage.getByRole('button', { name: 'Does not exist' }).isVisible()).toBeTruthy();
});
test('b2 with await', async ({ shopPage }) => {
  expect(await shopPage.getByRole('button', { name: 'Does not exist' }).isVisible()).toBeTruthy();
});
test('c click without await', async ({ shopPage }) => {
  await expect(shopPage.getByRole('listitem')).toHaveCount(3);
  shopPage.getByRole('listitem').first().getByRole('button').click();
  expect(await shopPage.getByRole('status').textContent()).toBe('Cart: 1 item');
});
