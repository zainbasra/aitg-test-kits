// Engineer-verified. Based on the WebdriverIO docs
import { $, browser, expect } from '@wdio/globals'

describe('T6', () => {
    it('opens the Mechanical keyboard page with its name and $49.00 price', async () => {
        await browser.url(`${process.env.START_PAGE}.html`)
        await $('=Mechanical keyboard').click()
        await expect($('[data-testid="product-name"]')).toHaveText('Mechanical keyboard')
        await expect($('[data-testid="price"]')).toHaveText('$49.00')
    })
})
