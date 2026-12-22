// Engineer-verified. Based on the WebdriverIO docs
import { $, browser, expect } from '@wdio/globals'

describe('T2', () => {
    it('shows an error for postcode 1234 and places no order', async () => {
        await browser.url(`${process.env.START_PAGE}.html`)
        await $('=Log in').click()
        await $('aria/Email').setValue('demo@aitg.test')
        await $('aria/Password').setValue('Demo123!')
        await $('button=Log in').click()
        await expect($('[data-testid="user-name"]')).toHaveText('Demo User')
        await $('article*=Mechanical keyboard').$('button=Add to cart').click()
        await $('aria/Cart').click()
        await $('=Checkout').click()

        await $('aria/Full name').setValue('Demo User')
        await $('aria/Email').setValue('demo@aitg.test')
        await $('aria/Phone (digits only)').setValue('5551234567')
        await $('aria/Address').setValue('1 Test Street')
        await $('aria/Postcode (5 digits)').setValue('1234')
        await $('aria/Country').selectByVisibleText('United States')
        await $('aria/I accept the practice terms').click()
        await $('button=Place order').click()

        // Check 1: the message
        await expect($('[data-testid="zip-error"]')).toHaveText('Postcode must be 5 digits')
        // Check 2: no order is placed
        await expect(browser).toHaveUrl(expect.stringContaining('/checkout.html'))
        await $('=Orders').click()
        await expect($('[data-testid="no-orders"]')).toHaveText('No orders yet.')
    })
})
