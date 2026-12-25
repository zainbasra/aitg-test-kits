// Engineer-verified. Based on the WebdriverIO visual testing docs (default options, exact match)
import { $, browser, expect } from '@wdio/globals'

describe('T7', () => {
    it('the product list looks the same as the baseline', async () => {
        await browser.url(`${process.env.START_PAGE}.html`)
        await expect($('=Mechanical keyboard')).toBeDisplayed()
        await expect(browser).toMatchScreenSnapshot('product-list')
    })
})
