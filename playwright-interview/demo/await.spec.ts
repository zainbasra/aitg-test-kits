import { test, expect } from './fixtures';
test('missing await, last line', async ({ shopPage }) => {
  expect(shopPage.getByRole('heading')).toHaveText('Wrong shop');
});
test('missing await, more steps after it', async ({ shopPage }) => {
  expect(shopPage.getByRole('heading')).toHaveText('Wrong shop');
  await expect(shopPage.getByRole('listitem')).toHaveCount(3);
  await shopPage.getByRole('listitem').first().getByRole('button').click();
  await expect(shopPage.getByRole('status')).toHaveText('Cart: 1 item');
});
test('missing await, test runs 7 seconds', async ({ shopPage }) => {
  expect(shopPage.getByRole('heading')).toHaveText('Wrong shop');
  await shopPage.waitForTimeout(7000);
});
test('with await', async ({ shopPage }) => {
  await expect(shopPage.getByRole('heading')).toHaveText('Wrong shop');
});
