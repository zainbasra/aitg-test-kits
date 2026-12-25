import { test, expect, Page } from '@playwright/test';
// Practice login published on demo.aitestingguide.com (fake shop, fake data).
const EMAIL = process.env.SHOP_EMAIL ?? 'demo@aitg.test';
const PASS = process.env.SHOP_PASSWORD ?? 'Demo123!';

async function fresh(page: Page) {
  await page.goto('index.html?rename=0');
  await page.evaluate(() => localStorage.clear());
  await page.goto('index.html');
}
const card = (page: Page, name: string) => page.getByTestId('product-card').filter({ hasText: name });
async function addKeyboard(page: Page) {
  await card(page, 'Mechanical keyboard').getByRole('button', { name: /^add to (cart|basket)$/i }).click();
  await expect(page.getByTestId('cart-count')).toHaveText('1');
}
async function login(page: Page) {
  await page.goto('login.html?next=checkout.html');
  await page.getByTestId('email').fill(EMAIL);
  await page.getByTestId('password').fill(PASS);
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('checkout-form')).toBeVisible();
}
async function fillCheckout(page: Page, zip: string) {
  await page.getByTestId('name').fill('Alex Morgan');
  await page.getByTestId('email').fill('alex@example.com');
  await page.getByTestId('phone').fill('2125550198');
  await page.getByTestId('address').fill('123 Example Avenue');
  await page.getByTestId('zip').fill(zip);
  await page.getByTestId('country').selectOption('United States');
  await page.getByTestId('terms').check();
  await page.getByTestId('place-order').click();
}

test('1 buy flow: total $56.00 and an order number', async ({ page }) => {
  await fresh(page);
  await addKeyboard(page);
  await page.goto('cart.html');
  await expect(page.getByTestId('total')).toHaveText('$56.00');
  await login(page);
  await fillCheckout(page, '10001');
  await expect(page.getByTestId('confirmation-title')).toBeVisible();
  await expect(page.getByTestId('order-id')).toHaveText(/^AITG-\d{4}$/);
});

test('2 bad postcode is rejected and no order is placed', async ({ page }) => {
  await fresh(page);
  await addKeyboard(page);
  await login(page);
  await fillCheckout(page, '1234');
  await expect(page.getByTestId('zip-error')).toHaveText('Postcode must be 5 digits');
  await expect(page).toHaveURL(/checkout\.html/);
  await page.goto('orders.html');
  await expect(page.getByTestId('order-row')).toHaveCount(0);
});

test('3 empty cart cannot check out', async ({ page }) => {
  await fresh(page);
  await page.goto('cart.html');
  await expect(page.getByTestId('empty-cart')).toBeVisible();
  await expect(page.getByTestId('checkout')).toHaveCount(0);
});

test('4 reset shop empties the cart', async ({ page }) => {
  await fresh(page);
  await addKeyboard(page);
  await page.locator('#reset').click();
  await expect(page.getByTestId('cart-count')).toHaveText('0');
});

test('5 renamed button still found by role', async ({ page }) => {
  await fresh(page);
  await page.goto('index.html?rename=1');
  await expect(page.getByTestId('switch-banner')).toContainText('rename');
  await addKeyboard(page);
});
