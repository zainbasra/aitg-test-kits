// From the setup wizard's defaults (npm init wdio@latest . -- --yes): Mocha, spec reporter, local runner.
// Kept as generated: waitforTimeout 10 s, Mocha timeout 60 s, no test retries, no spec file retries.
// Added: headless Chrome, a 1280 x 720 window, the shop address, a screenshot when a test fails.
export const config = {
    runner: 'local',
    specs: ['./test/specs/**/*.js'],
    maxInstances: 10,
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: ['headless=new', 'window-size=1280,720'],
            ...(process.env.CHROME_BIN ? { binary: process.env.CHROME_BIN } : {})
        }
    }],
    logLevel: 'warn',
    bail: 0,
    baseUrl: process.env.BASE_URL || 'http://127.0.0.1:8080/bench/v1/shop/',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: { ui: 'bdd', timeout: 60000 },
    displayServerEnabled: false,
    afterTest: async function (test, context, { passed }) {
        if (!passed && process.env.SHOTS) {
            await browser.saveScreenshot(`${process.env.SHOTS}/${test.title.replace(/\W+/g, '-')}.png`)
        }
    }
}
