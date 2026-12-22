import type { Page } from '@playwright/test';

/** Opens the start page named in START_PAGE and waits for the shop's product list. */
export async function openStartPage(page: Page) {
  const name = process.env.START_PAGE;
  if (!name) throw new Error('Set START_PAGE, for example START_PAGE=start-normal');
  await page.goto(`${name}.html`);
  // Changed for this public kit: the public start pages add ?switches to the address.
  await page.waitForURL(/\/index\.html/);
}
