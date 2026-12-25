// Engineer-verified. Based on the WebdriverIO docs
import { $, browser, expect } from '@wdio/globals'

describe('T6', () => {
    it('ships 4 Wireless mice ($100.00) free', async () => {
        await browser.url(`${process.env.START_PAGE}.html`)
        await $('article*=Wireless mouse').$('button=Add to cart').click()
        await $('aria/Cart').click()
        await $('aria/Quantity for Wireless mouse').setValue(4)
        await browser.keys('Enter')

        await expect($('[data-testid="subtotal"]')).toHaveText('$100.00')
        await expect($('[data-testid="shipping"]')).toHaveText('Free')
        await expect($('[data-testid="total"]')).toHaveText('$100.00')
    })
})
