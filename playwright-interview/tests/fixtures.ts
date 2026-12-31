import { test as base, expect, type Page } from '@playwright/test';

export const test = base.extend<{ shopPage: Page }>({
  shopPage: async ({ page }, use) => {
    await page.goto('/');
    await page.getByLabel('User').fill('demo');
    await page.getByLabel('Password').fill('secret123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByTestId('welcome')).toBeVisible();
    await use(page); // the test runs here
    // cleanup goes here
  },
});
export { expect };
