# WebdriverIO tests, Chrome

Tests for the AITG Demo Shop, served locally. No test retries. The setup is the wizard's default (`npm init wdio@latest . -- --yes`) with headless Chrome.

1. Serve the shop from the `demo-shop/` folder of `aitg-test-kits`:
   `python3 -m http.server 8080 --bind 127.0.0.1`
2. In this folder: `npm install`
3. Run one test against one start page:
   `START_PAGE=start-normal npx wdio run ./wdio.conf.js --spec test/specs/t1-checkout.js`
   To use your own Chrome, set `CHROME_BIN`. To use your own ChromeDriver, set `CHROMEDRIVER_PATH`.

`START_PAGE` is the start page name without `.html`. The list is in [the main README](../README.md). `BASE_URL` changes the shop address.

Visual test: `START_PAGE=start-normal npx wdio run ./wdio.visual.conf.js --spec test/specs/t7-visual.js`. It needs the official `@wdio/visual-service` add-on. The first run saves the baseline in `test/baseline/`.

`extra-api-mock.js` hung in our test container. Use `extra-api.js`.
