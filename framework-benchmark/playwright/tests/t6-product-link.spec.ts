// Engineer-verified. Based on the Playwright docs
import { test, expect } from '@playwright/test';
import { openStartPage } from './start-page';

test('T6: the Mechanical keyboard link opens its page with the $49.00 price', async ({ page }) => {
  await openStartPage(page);
  await page.getByRole('link', { name: 'Mechanical keyboard' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mechanical keyboard');
  await expect(page.getByTestId('price')).toHaveText('$49.00');
});
