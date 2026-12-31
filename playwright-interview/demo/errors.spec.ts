import { test, expect } from './fixtures';
test('strict', async ({ shopPage }) => { await expect(shopPage.getByRole('listitem')).toHaveCount(3); await shopPage.getByRole('button', { name: 'Add to cart' }).click(); });
test('timeout', async ({ shopPage }) => { test.setTimeout(3000); await shopPage.getByRole('button', { name: 'Does not exist' }).click(); });
test('soft', async ({ shopPage }) => { await expect.soft(shopPage.getByTestId('welcome')).toHaveText('Wrong text', { timeout: 1000 }); await expect.soft(shopPage.getByRole('heading')).toHaveText('Nope', { timeout: 1000 }); await expect(shopPage.getByTestId('welcome')).toBeVisible(); });
