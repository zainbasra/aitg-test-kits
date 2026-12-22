// Engineer-verified. Extra test for T8.5: the same new-tab check with the built-in browser.waitForTarget(),
// as in the Puppeteer API docs. t8-lab.js waits for the tab with a small promise that we wrote.
import assert from 'node:assert/strict'
import { runTest, START_URL } from './run-test.js'

await runTest('T8.5 extra: new-tab link with waitForTarget', async (page, browser) => {
  await page.goto(START_URL)
  await page.locator('::-p-aria([name="Test lab"][role="link"])').click()
  await page.locator('::-p-text(Open help \\(new tab\\))').click()
  const target = await browser.waitForTarget(target => target.url().includes('help.html'))
  const tab = await target.page()
  await tab.locator('h1').wait()
  assert.match(tab.url(), /help\.html/)
})
