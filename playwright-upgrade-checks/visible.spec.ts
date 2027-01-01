import { test, expect } from '@playwright/test';
const html = '<button hidden>Save</button><button>Save</button>';
test('default', async ({ page }) => {
  await page.setContent(html);
  console.log('@@buttons found, default', await page.locator('button').count());
  const r = await page.locator('button').click({ timeout: 1500 }).then(() => 'pass', e => e.message.split('\n')[0]);
  console.log('@@click, default', r);
});
test.describe('visible only', () => {
  test.use({ locateOnlyVisible: true } as any);
  test('with locateOnlyVisible', async ({ page }) => {
    await page.setContent(html);
    console.log('@@buttons found, visible only', await page.locator('button').count());
    console.log('@@click, visible only', await page.locator('button').click({ timeout: 1500 }).then(() => 'pass', () => 'fail'));
    await page.setContent('<div id="spin" hidden>Loading</div>');
    console.log('@@toBeHidden for a hidden part', await expect(page.locator('#spin')).toBeHidden({ timeout: 800 }).then(() => 'pass', () => 'fail'));
    console.log('@@toBeAttached for a hidden part', await expect(page.locator('#spin')).toBeAttached({ timeout: 800 }).then(() => 'pass', () => 'fail'));
  });
});
