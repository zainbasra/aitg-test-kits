// Engineer-verified. Based on the Puppeteer docs. One run per item, so each item gets its own result.
import assert from 'node:assert/strict'
import { runTest, START_URL } from './run-test.js'

async function openLab(page) {
  await page.goto(START_URL)
  await page.locator('::-p-aria([name="Test lab"][role="link"])').click()
}

await runTest('T8.1 late message', async page => {
  await openLab(page)
  await page.locator('::-p-aria([name="Load message"][role="button"])').click()
  await page.locator('[data-testid="late-message"]::-p-text(Hello from the server!)').wait()
})

await runTest('T8.2 in-page dialog', async page => {
  await openLab(page)
  await page.locator('::-p-aria([name="Delete item"][role="button"])').click()
  await page.locator('[role="dialog"] ::-p-text(Yes, continue)').click()
  await page.locator('::-p-text(Item deleted)').wait()
})

await runTest('T8.3 iframe form', async page => {
  await openLab(page)
  const iframe = await page.waitForSelector('iframe[title="Newsletter form"]')
  const frame = await iframe.contentFrame()
  await frame.locator('[data-testid="frame-email"]').fill('demo@aitg.test')
  await frame.locator('::-p-aria([name="Join"][role="button"])').click()
  await frame.locator('::-p-text(Thanks!)').wait()
})

await runTest('T8.4 shadow-DOM button', async page => {
  await openLab(page)
  await page.locator('aitg-rating >>> [data-testid="rate-up"]').click()
  const rating = await page.locator('aitg-rating >>> [data-testid="rating"]').map(el => el.textContent).wait()
  assert.equal(rating, '1 like')
})

await runTest('T8.5 new-tab link', async page => {
  await openLab(page)
  const [popup] = await Promise.all([
    new Promise(resolve => page.once('popup', resolve)),
    page.locator('::-p-text(Open help \\(new tab\\))').click(),
  ])
  await popup.locator('h1').wait()
  assert.match(popup.url(), /help\.html/)
})

await runTest('T8.6 file picker', async page => {
  await openLab(page)
  const input = await page.waitForSelector('input[type=file]')
  await input.uploadFile('tests/sample.txt')
  await page.locator('[data-testid="file-name"]::-p-text(sample.txt)').wait()
})
