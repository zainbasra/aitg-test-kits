// Engineer-verified. Based on the Puppeteer docs
import assert from 'node:assert/strict'
import { runTest, START_URL } from './run-test.js'

await runTest('T2: postcode 1234 shows an error and places no order', async page => {
  await page.goto(START_URL)
  await page.locator('::-p-aria([name="Log in"][role="link"])').click()
  await page.locator('::-p-aria(Email)').fill('demo@aitg.test')
  await page.locator('::-p-aria(Password)').fill('Demo123!')
  await page.locator('::-p-aria([name="Log in"][role="button"])').click()
  await page.locator('nav ::-p-text(Demo User)').wait()
  await page.locator('[data-testid="product-card"][data-product-id="1"] ::-p-text(Add to cart)').click()
  await page.locator('::-p-aria([name="Cart"][role="link"])').click()
  await page.locator('::-p-aria([name="Checkout"][role="link"])').click()

  await page.locator('::-p-aria(Full name)').fill('Demo User')
  await page.locator('::-p-aria(Email)').fill('demo@aitg.test')
  await page.locator('::-p-aria([name="Phone (digits only)"])').fill('5551234567')
  await page.locator('::-p-aria(Address)').fill('1 Test Street')
  await page.locator('::-p-aria([name="Postcode (5 digits)"])').fill('1234')
  await page.locator('::-p-aria(Country)').fill('United States')
  await page.locator('::-p-aria([name="I accept the practice terms"][role="checkbox"])').click()
  await page.locator('::-p-aria([name="Place order"][role="button"])').click()

  // Check 1: the message
  await page.locator('::-p-text(Postcode must be 5 digits)').wait()
  // Check 2: no order is placed
  assert.match(page.url(), /\/checkout\.html/)
  await page.locator('::-p-aria([name="Orders"][role="link"])').click()
  await page.locator('::-p-text(No orders yet.)').wait()
})
