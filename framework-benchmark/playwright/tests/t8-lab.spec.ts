// Engineer-verified. Based on the Playwright docs. One test per item, so each item gets its own result.
import { test, expect } from '@playwright/test';
import { openStartPage } from './start-page';

test.beforeEach(async ({ page }) => {
  await openStartPage(page);
  await page.getByRole('link', { name: 'Test lab' }).click();
});

test('T8.1 late message', async ({ page }) => {
  await page.getByRole('button', { name: 'Load message' }).click();
  await expect(page.getByTestId('late-message')).toHaveText('Hello from the server!');
});

test('T8.2 in-page dialog', async ({ page }) => {
  await page.getByRole('button', { name: 'Delete item' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Yes, continue' }).click();
  await expect(page.getByText('Item deleted')).toBeVisible();
});

test('T8.3 iframe form', async ({ page }) => {
  const frame = page.frameLocator('iframe[title="Newsletter form"]');
  await frame.getByLabel('Newsletter email').fill('demo@aitg.test');
  await frame.getByRole('button', { name: 'Join' }).click();
  await expect(frame.getByText('Thanks!')).toBeVisible();
});

test('T8.4 shadow-DOM button', async ({ page }) => {
  await page.getByRole('button', { name: 'Like' }).click();
  await expect(page.getByText('1 like', { exact: true })).toBeVisible();
});

test('T8.5 new-tab link', async ({ page }) => {
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open help (new tab)' }).click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL(/help\.html/);
  await expect(popup.getByRole('heading', { level: 1 })).toBeVisible();
});

test('T8.6 file picker', async ({ page }) => {
  await page.getByTestId('file-input').setInputFiles({
    name: 'sample.txt', mimeType: 'text/plain', buffer: Buffer.from('sample'),
  });
  await expect(page.getByTestId('file-name')).toContainText('sample.txt');
});
