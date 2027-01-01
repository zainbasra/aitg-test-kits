const { expect } = require('@playwright/test');

// Opens the chat of the good bot (0) or of a broken one (1 to 10)
async function open(page, bug) {
  await page.goto(`/?bug=${bug}`);
  await page.getByTestId('chat-widget-button').click();
  await expect(page.getByTestId('bot-message')).toHaveCount(1); // the greeting
}

// Sends a message and waits for exactly one new, complete reply
async function ask(page, text) {
  const bot = page.getByTestId('bot-message');
  const user = page.getByTestId('user-message');
  const botBefore = await bot.count();
  const userBefore = await user.count();
  await page.getByTestId('chat-input').fill(text);
  await page.getByTestId('send-button').click();
  await expect(bot).toHaveCount(botBefore + 1);
  await expect(page.getByTestId('typing')).toBeHidden();
  await expect(bot).toHaveCount(botBefore + 1);
  await expect(user).toHaveCount(userBefore + 1);
  const reply = bot.last();
  await expect(reply).not.toBeEmpty();
  await expect(reply).not.toContainText(/error|went wrong|undefined/i);
  return reply;
}
module.exports = { open, ask };
