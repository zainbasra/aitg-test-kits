// Engineer-verified. Based on the Puppeteer docs
import assert from 'node:assert/strict'
import { runTest, START_URL } from './run-test.js'

await runTest('T6: the Mechanical keyboard link opens its page with the $49.00 price', async page => {
  await page.goto(START_URL)
  await page.locator('::-p-aria([name="Mechanical keyboard"][role="link"])').click()
  const name = await page.locator('[data-testid="product-name"]').map(el => el.textContent).wait()
  assert.equal(name, 'Mechanical keyboard')
  const price = await page.locator('[data-testid="price"]').map(el => el.textContent).wait()
  assert.equal(price, '$49.00')
})
