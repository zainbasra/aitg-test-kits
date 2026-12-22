// Engineer-verified. Based on the WebdriverIO docs (built-in WebDriver BiDi events, the pattern from "Browser Logs")
import { browser, expect } from '@wdio/globals'

describe('Extra', () => {
    it('the product API request succeeds', async () => {
        const responses = []
        await browser.sessionSubscribe({ events: ['network.responseCompleted'] })
        browser.on('network.responseCompleted', (event) => {
            if (/\/api\/.*products/.test(event.request.url)) responses.push(event.response)
        })

        await browser.url(`${process.env.START_PAGE}.html`)
        await browser.waitUntil(() => responses.length > 0, { timeoutMsg: 'no product API response was seen' })
        expect(responses[0].status).toBe(200)
    })
})
