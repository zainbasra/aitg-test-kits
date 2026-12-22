# Puppeteer tests, Chrome

Tests for the AITG Demo Shop, served locally. Puppeteer is a browser library with no test runner, so each test is a plain Node.js script. `tests/run-test.js` starts the browser and prints PASS or FAIL. No retries. Default timeout: 30 s per step.

1. Serve the shop from the `demo-shop/` folder of `aitg-test-kits`:
   `python3 -m http.server 8080 --bind 127.0.0.1`
2. In this folder: `npm install`, then `npx puppeteer browsers install chrome` if npm did not download Chrome
3. Run one test against one start page:
   `START_PAGE=start-normal node tests/t1-checkout.js`

`START_PAGE` is the start page name without `.html`. The list is in [the main README](../README.md). `BASE_URL` changes the shop address.

`t8-new-tab-wait-for-target.js` is an extra test for the new tab. It uses the built-in `browser.waitForTarget()`.
