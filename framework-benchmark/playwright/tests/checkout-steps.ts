import { expect, type Page } from '@playwright/test';

export async function logIn(page: Page) {
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByLabel('Email').fill('demo@aitg.test');
  await page.getByLabel('Password').fill('Demo123!');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByText('Demo User')).toBeVisible();
}

export async function addToCart(page: Page, product: string) {
  await page
    .getByRole('article')
    .filter({ has: page.getByRole('link', { name: product }) })
    .getByRole('button', { name: 'Add to cart' })
    .click();
}
