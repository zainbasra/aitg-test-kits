import fs from 'fs';
import { test, expect } from './fixtures';

test('order a webcam', async ({ shopPage }) => {
  await shopPage.getByRole('listitem').filter({ hasText: 'Webcam' })
    .getByRole('button', { name: 'Add to cart' }).click();
  await expect(shopPage.getByRole('status')).toHaveText('Cart: 1 item');
  await shopPage.getByRole('button', { name: 'Checkout' }).click();
  await expect(shopPage.getByText(/Order #\d+ placed/)).toBeVisible();
});

test('auto-wait', async ({ shopPage }) => {
  const button = shopPage.getByRole('button', { name: 'Checkout' });
  await expect(button).toBeDisabled();
  await shopPage.evaluate(() => setTimeout(() => { (document.querySelector('#checkout') as HTMLButtonElement).disabled = false; }, 1200));
  const t = Date.now(); await button.click(); console.log('AUTOWAIT', Date.now() - t);
});

test('isVisible does not wait', async ({ shopPage }) => {
  const button = shopPage.getByRole('button', { name: 'Add to cart' }).first();
  const t = Date.now();
  const now = await button.isVisible(); console.log('ISVISIBLE', now, Date.now() - t);
  expect(now).toBe(false);
  await expect(button).toBeVisible(); // waits, then passes
});

test('contexts', async ({ browser }) => {
  const a = await browser.newContext(); const b = await browser.newContext();
  const p1 = await a.newPage(); const p2 = await b.newPage();
  await p1.goto('http://127.0.0.1:8766'); await p2.goto('http://127.0.0.1:8766');
  await p1.evaluate(() => localStorage.setItem('token', 'abc'));
  expect(await p1.evaluate(() => localStorage.getItem('token'))).toBe('abc');
  expect(await p2.evaluate(() => localStorage.getItem('token'))).toBe(null);
  await a.close(); await b.close();
});

test('login once', async ({ shopPage, browser }, info) => {
  const file = info.outputPath('auth.json');
  await shopPage.context().storageState({ path: file });
  const second = await browser.newContext({ storageState: file });
  const page = await second.newPage(); await page.goto('http://127.0.0.1:8766');
  await expect(page.getByTestId('welcome')).toBeVisible(); // no login form
  await second.close();
});

test('mock the API', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('token', 'abc'));
  await page.route('**/api/products', route => route.fulfill({
    json: [{ id: 9, name: 'Mock mouse', price: 1 }],
  }));
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(1);
  await expect(page.getByRole('listitem')).toContainText('Mock mouse - $1');
});

test('error path', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('token', 'abc'));
  await page.route('**/api/products', route => route.fulfill({ status: 500 }));
  await page.goto('/');
  await expect(page.getByText('Could not load products')).toBeVisible();
});

test('create an order with the API', async ({ request }) => {
  const created = await request.post('/api/orders', { data: { items: 2 } });
  expect(created.status()).toBe(201);
  const { id } = await created.json();

  const orders = await (await request.get('/api/orders')).json();
  expect(orders).toContainEqual({ id, items: 2 });
});

test('iframe', async ({ shopPage }) => {
  const help = shopPage.frameLocator('iframe[title="Help"]');
  await help.getByRole('button', { name: 'Contact support' }).click();
  await expect(help.getByRole('button', { name: 'Sent' })).toBeVisible();
});

test('new tab', async ({ shopPage }) => {
  const tabPromise = shopPage.waitForEvent('popup');
  await shopPage.getByRole('link', { name: 'Terms' }).click();
  const tab = await tabPromise;
  await expect(tab.getByRole('heading')).toHaveText('Terms of use');
});

test('dialog', async ({ shopPage }) => {
  await shopPage.getByRole('listitem').filter({ hasText: 'Webcam' }).getByRole('button').click();
  shopPage.once('dialog', dialog => dialog.accept());
  await shopPage.getByRole('button', { name: 'Clear cart' }).click();
  await expect(shopPage.getByRole('status')).toHaveText('Cart: 0 items');
});

test('upload', async ({ shopPage }) => {
  await shopPage.getByLabel('Photo').setInputFiles({
    name: 'cat.png', mimeType: 'image/png', buffer: Buffer.from('test'),
  });
  await expect(shopPage.getByTestId('file')).toHaveText('cat.png');
});

test('download', async ({ shopPage }) => {
  const downloadPromise = shopPage.waitForEvent('download');
  await shopPage.getByRole('link', { name: 'Download report' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('report.csv');
  expect(fs.readFileSync(await download.path(), 'utf8')).toContain('Webcam,59');
});

test('prices from the page', async ({ shopPage }) => {
  await expect(shopPage.getByRole('listitem')).toHaveCount(3);
  const rows = await shopPage.getByRole('listitem').allTextContents();
  const prices = rows.map(row => Number(row.match(/\$(\d+)/)![1]));
  expect(Math.max(...prices)).toBe(59);
});
