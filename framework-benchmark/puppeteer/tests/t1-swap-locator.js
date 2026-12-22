// Extra check, not part of the scored benchmark: the same Task 1 test, but the Add to cart button is found by its test id.
import assert from 'node:assert/strict'
import { runTest, START_URL } from './run-test.js'

await runTest('T1 with a test id: log in, buy the Mechanical keyboard, get an order number', async page => {
  await page.goto(START_URL)

  await page.locator('::-p-aria([name="Log in"][role="link"])').click()
  await page.locator('::-p-aria(Email)').fill('demo@aitg.test')
  await page.locator('::-p-aria(Password)').fill('Demo123!')
  await page.locator('::-p-aria([name="Log in"][role="button"])').click()
  await page.locator('nav ::-p-text(Demo User)').wait()

  await page.locator('[data-testid="product-card"][data-product-id="1"] [data-testid="add-to-cart"]').click()

  await page.locator('::-p-aria([name="Cart"][role="link"])').click()
  const cartRow = await page.locator('[data-testid="cart-row"]').map(row => row.textContent).wait()
  assert.match(cartRow, /Mechanical keyboard/)
  const total = await page.locator('[data-testid="total"]').map(el => el.textContent).wait()
  assert.equal(total, '$56.00')
  await page.locator('::-p-aria([name="Checkout"][role="link"])').click()

  await page.locator('::-p-aria(Full name)').fill('Demo User')
  await page.locator('::-p-aria(Email)').fill('demo@aitg.test')
  await page.locator('::-p-aria([name="Phone (digits only)"])').fill('5551234567')
  await page.locator('::-p-aria(Address)').fill('1 Test Street')
  await page.locator('::-p-aria([name="Postcode (5 digits)"])').fill('12345')
  await page.locator('::-p-aria(Country)').fill('United States')
  await page.locator('::-p-aria([name="I accept the practice terms"][role="checkbox"])').click()
  await page.locator('::-p-aria([name="Place order"][role="button"])').click()

  await page.locator('h1::-p-text(Thank you, your order is placed)').wait()
  const orderNumber = await page.locator('[data-testid="order-id"]').map(el => el.textContent).wait()
  assert.match(orderNumber, /\S+/)
})
