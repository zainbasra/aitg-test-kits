import { test, expect } from '@playwright/test';
import fs from 'fs';
const S = JSON.parse(fs.readFileSync('cheat.json', 'utf8'));
for (const [h, rows] of S) for (const [t, code, id] of rows) test(`${h}: ${t}`, async ({ page }) => {
  await page.setContent(fs.readFileSync('cheat.html', 'utf8'));
  await expect(page.locator('#m-shadow')).toBeVisible();
  const l = new Function('page', 'return ' + code)(page);
  await expect(l).toHaveCount(1); await expect(l).toHaveAttribute('id', id);
});
test('xpath cannot see shadow', async ({ page }) => { await page.setContent(fs.readFileSync('cheat.html', 'utf8')); await expect(page.locator('#m-shadow')).toBeVisible(); expect(await page.locator("//button[text()='Like']").count()).toBe(0); });
test('substring: name matches part', async ({ page }) => { await page.setContent('<button>Log in</button><button>Log in with SSO</button>'); console.log('SUB', await page.getByRole('button', { name: 'log in' }).count(), await page.getByRole('button', { name: 'Log in', exact: true }).count(), await page.getByText('log in').count()); });
test('codegen pick', async ({ page }) => { await page.setContent(fs.readFileSync('cheat.html', 'utf8')); for (const s of ['#m-submit','#email','.btn-primary','#m-cell']) console.log('NORM', s, String(await (page.locator(s) as any).normalize?.())); });
