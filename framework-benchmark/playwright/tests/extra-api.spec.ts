// Engineer-verified. Based on the Playwright docs (built-in network events)
import { test, expect } from '@playwright/test';

test('Extra: the product API request succeeds', async ({ page }) => {
  const responsePromise = page.waitForResponse(/\/api\/.*products/);
  await page.goto(`${process.env.START_PAGE}.html`);
  const response = await responsePromise;
  expect(response.status(), `status of ${response.url()}`).toBe(200);
});
