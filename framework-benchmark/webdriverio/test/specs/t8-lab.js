// Engineer-verified. Based on the WebdriverIO docs. One test per item, so each item gets its own result.
import { $, browser, expect } from '@wdio/globals'

describe('T8', () => {
    let page

    beforeEach(async () => {
        page = await browser.url(`${process.env.START_PAGE}.html`)
        await $('=Test lab').click()
    })

    it('T8.1 late message', async () => {
        await $('button=Load message').click()
        await expect($('[data-testid="late-message"]')).toHaveText('Hello from the server!')
    })

    it('T8.2 in-page dialog', async () => {
        await $('button=Delete item').click()
        await $('button=Yes, continue').click()
        await expect($('[data-testid="modal-result"]')).toHaveText('Item deleted')
    })

    it('T8.3 iframe form', async () => {
        const frame = await page.frame('iframe')
        await frame.$('[data-testid="frame-email"]').setValue('demo@aitg.test')
        await frame.$('button=Join').click()
        await expect(frame.$('[data-testid="frame-message"]')).toHaveText(expect.stringContaining('Thanks!'))
    })

    it('T8.4 shadow-DOM button', async () => {
        await $('[data-testid="rate-up"]').click()
        await expect($('[data-testid="rating"]')).toHaveText('1 like')
    })

    it('T8.5 new-tab link', async () => {
        await $('=Open help (new tab)').click()
        const tab = await browser.waitUntil(async () => (
            (await browser.browsingContexts()).find((context) => context.url.includes('help.html'))
        ))
        await expect(tab.$('h1')).toBeDisplayed()
    })

    it('T8.6 file picker', async () => {
        await $('[data-testid="file-input"]').setFiles('test/sample.txt')
        await expect($('[data-testid="file-name"]')).toHaveText(expect.stringContaining('sample.txt'))
    })
})
