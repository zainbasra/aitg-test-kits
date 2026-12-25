// Engineer-verified. Based on the Puppeteer docs
import assert from 'node:assert/strict'
import { runTest, START_URL } from './run-test.js'

await runTest('T6: 4 Wireless mice ($100.00) ship free', async page => {
  await page.goto(START_URL)
  await page.locator('[data-testid="product-card"][data-product-id="6"] ::-p-text(Add to cart)').click()
  await page.locator('::-p-aria([name="Cart"][role="link"])').click()
  await page.locator('::-p-aria(Quantity for Wireless mouse)').fill('4')
  await page.keyboard.press('Enter')

  await page.locator('[data-testid="subtotal"]::-p-text($100.00)').wait()
  const shipping = await page.locator('[data-testid="shipping"]').map(el => el.textContent).wait()
  assert.equal(shipping, 'Free')
  const total = await page.locator('[data-testid="total"]').map(el => el.textContent).wait()
  assert.equal(total, '$100.00')
})
