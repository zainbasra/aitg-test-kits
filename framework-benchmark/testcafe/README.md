# TestCafe tests, Chrome

Tests for the AITG Demo Shop, served locally. No retries (quarantine mode is off by default). Default timeouts: 10 s for selectors, 3 s for assertions.

1. Serve the shop from the `demo-shop/` folder of `aitg-test-kits`:
   `python3 -m http.server 8080 --bind 127.0.0.1`
2. In this folder: `npm install`
3. Run one test against one start page:
   `START_PAGE=start-normal npx testcafe chrome:headless tests/t1-checkout.js`

`START_PAGE` is the start page name without `.html`. The list is in [the main README](../README.md). `BASE_URL` changes the shop address.

The new-tab test (T8.5) fails with the default settings. It passes with `--disable-native-automation` or `--experimental-multiple-windows`.
