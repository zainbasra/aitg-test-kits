import { test, expect } from './fixtures';
test('shop looks the same', async ({ shopPage }) => {
  await expect(shopPage.getByRole('listitem')).toHaveCount(3);
  if (process.env.CHANGE) await shopPage.addStyleTag({ content: 'h1 { color: red }' });
  await expect(shopPage).toHaveScreenshot('shop.png');
});
