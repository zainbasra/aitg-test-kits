// Engineer-verified. Based on the Puppeteer docs (built-in page.waitForResponse)
import assert from 'node:assert/strict'
import { runTest, START_URL } from './run-test.js'

await runTest('Extra: the product API request succeeds', async page => {
  const [response] = await Promise.all([
    page.waitForResponse(res => /\/api\/.*products/.test(res.url())),
    page.goto(START_URL),
  ])
  assert.equal(response.status(), 200, `status of ${response.url()}: ${response.status()}`)
})
