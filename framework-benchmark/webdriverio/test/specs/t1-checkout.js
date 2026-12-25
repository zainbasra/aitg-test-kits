// Engineer-verified. Based on the WebdriverIO docs (text and aria/ selectors first, then data-testid)
import { $, browser, expect } from '@wdio/globals'

describe('T1', () => {
    it('logs in, buys the Mechanical keyboard and gets an order number', async () => {
        await browser.url(`${process.env.START_PAGE}.html`)

        await $('=Log in').click()
        await $('aria/Email').setValue('demo@aitg.test')
        await $('aria/Password').setValue('Demo123!')
        await $('button=Log in').click()
        await expect($('[data-testid="user-name"]')).toHaveText('Demo User')

        await $('article*=Mechanical keyboard').$('button=Add to cart').click()

        await $('aria/Cart').click()
        await expect($('[data-testid="cart-row"]')).toHaveText(expect.stringContaining('Mechanical keyboard'))
        await expect($('[data-testid="total"]')).toHaveText('$56.00')
        await $('=Checkout').click()

        await $('aria/Full name').setValue('Demo User')
        await $('aria/Email').setValue('demo@aitg.test')
        await $('aria/Phone (digits only)').setValue('5551234567')
        await $('aria/Address').setValue('1 Test Street')
        await $('aria/Postcode (5 digits)').setValue('12345')
        await $('aria/Country').selectByVisibleText('United States')
        await $('aria/I accept the practice terms').click()
        await $('button=Place order').click()

        await expect($('h1=Thank you, your order is placed')).toBeDisplayed()
        await expect($('[data-testid="order-id"]')).toHaveText(/\S+/)
    })
})
