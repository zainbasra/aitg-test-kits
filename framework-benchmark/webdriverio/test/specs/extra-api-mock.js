// Engineer-verified. Based on the WebdriverIO docs (built-in browser.mock, used only to watch the request)
// Attempt 1. This version hung in our test container (see the results file). extra-api.js is attempt 2.
import { browser, expect } from '@wdio/globals'

describe('Extra', () => {
    it('the product API request succeeds', async () => {
        const products = await browser.mock('*/api/products*')
        await browser.url(`${process.env.START_PAGE}.html`)
        await products.waitForResponse()
        expect(products.calls[0].response.status).toBe(200)
    })
})
