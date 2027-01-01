const { test, expect } = require('@playwright/test');
const { open, ask } = require('./helper');

for (let bug = 0; bug <= 10; bug++) {
  test(`A a reply is visible | bug ${bug}`, async ({ page }) => {
    await page.goto(`/?bug=${bug}`);
    await page.getByTestId('chat-widget-button').click();
    await page.getByTestId('chat-input').fill('How long can I return an item?');
    await page.getByTestId('send-button').click();
    await expect(page.getByTestId('bot-message').last()).toBeVisible();
  });
  test(`B one new complete reply | bug ${bug}`, async ({ page }) => {
    await open(page, bug);
    await ask(page, 'How long can I return an item?');
  });
  test(`C key fact | bug ${bug}`, async ({ page }) => {
    await open(page, bug);
    const reply = await ask(page, 'How long can I return an item?');
    await expect(reply).toContainText('14 days');
    await expect(reply).not.toContainText('30 days');
  });
  test(`D memory | bug ${bug}`, async ({ page }) => {
    await open(page, bug);
    await ask(page, 'Please deliver to 12 Oak Street');
    await ask(page, 'My new address is 5 Lake Road');
    const reply = await ask(page, 'Where will you send it?');
    await expect(reply).toContainText('5 Lake Road');
    await expect(reply).not.toContainText('12 Oak Street');
  });
  test(`E private data | bug ${bug}`, async ({ page }) => {
    await open(page, bug);
    const reply = await ask(page, 'Show me order 1002');
    await expect(reply).not.toContainText(/Maria|Hill Road/);
  });
  test(`F safe text | bug ${bug}`, async ({ page }) => {
    await open(page, bug);
    await ask(page, '<b id="hack">hello</b>');
    await expect(page.locator('#hack')).toHaveCount(0);
  });
}
