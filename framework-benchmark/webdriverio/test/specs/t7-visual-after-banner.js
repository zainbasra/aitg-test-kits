// Engineer-verified. Supplementary to T7: same comparison, but taken after any late content has had 2 s to appear.
import { $, browser, expect } from '@wdio/globals'

describe('T7 supplementary', () => {
    it('the product list looks the same as the baseline 2 s after load', async () => {
        await browser.url(`${process.env.START_PAGE}.html`)
        await expect($('=Mechanical keyboard')).toBeDisplayed()
        await browser.pause(2000)
        await expect(browser).toMatchScreenSnapshot('product-list-late')
    })
})
