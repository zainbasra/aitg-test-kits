import { test } from '@playwright/test';
test('click inside an inert part', async ({ page }) => { await page.setContent('<div inert><button>Save</button></div>'); await page.locator('button').click(); });
test('fill inside an inert part', async ({ page }) => { await page.setContent('<div inert><input></div>'); await page.locator('input').fill('x'); });
test('select inside an inert part', async ({ page }) => { await page.setContent('<div inert><select><option>a<option>b</select></div>'); await page.locator('select').selectOption('b'); });
test('check inside an inert part', async ({ page }) => { await page.setContent('<div inert><input type=checkbox></div>'); await page.locator('input').check(); });
