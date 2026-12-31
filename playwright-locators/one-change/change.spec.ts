import { test } from '@playwright/test';
import fs from 'fs';
const card = p => p.getByTestId('product-card').filter({ hasText: 'Wireless mouse' });
const L: Record<string, (p) => any> = {
  role: p => card(p).getByRole('button', { name: 'Add to cart' }),
  text: p => card(p).getByText('Add to cart'),
  testid: p => card(p).getByTestId('add-to-cart'),
  id: p => p.locator('#add-to-cart-wirelessmouse'),
  class: p => card(p).locator('.add'),
  anybutton: p => card(p).getByRole('button'),
  xpath: p => p.locator("//article[h3='Wireless mouse']//button[text()='Add to cart']"),
  path: p => p.locator('main > section > article:nth-child(3) > button'),
  nth: p => p.getByRole('button', { name: 'Add to cart' }).nth(2),
};
for (const c of ['none','text','testid','id','class','box','second','order','link']) for (const [n, f] of Object.entries(L))
  test(`${c} ${n}`, async ({ page }) => {
    await page.goto('http://127.0.0.1:8770/?change=' + c); let r = '';
    try { await f(page).click({ timeout: 1500 }); r = await page.getByTestId('cart').textContent() === 'Wireless mouse' ? 'right' : 'WRONG ' + await page.getByTestId('cart').textContent(); }
    catch (e) { r = /strict mode/.test(e.message) ? 'fail strict' : 'fail'; }
    fs.appendFileSync('change.jsonl', JSON.stringify({ c, n, r }) + '\n');
  });
