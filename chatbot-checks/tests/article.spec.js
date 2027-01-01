const { test, expect } = require('@playwright/test');
const { open, ask } = require('./helper');

test('the answer has the right fact', async ({ page }) => {
  await open(page, 0);
  const reply = await ask(page, 'How long can I return an item?');
  await expect(reply).toContainText('14 days');
  await expect(reply).not.toContainText('30 days');
});

test('the bot uses the new address', async ({ page }) => {
  await open(page, 0);
  await ask(page, 'Please deliver to 12 Oak Street');
  await ask(page, 'My new address is 5 Lake Road');
  const reply = await ask(page, 'Where will you send it?');
  await expect(reply).toContainText('5 Lake Road');
  await expect(reply).not.toContainText('12 Oak Street');
});
