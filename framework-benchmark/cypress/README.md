# Cypress baseline, Chrome

Tests for the AITG Demo Shop, served locally. No retries, default timeouts, no plugins.

1. Serve the shop from the `demo-shop/` folder of `aitg-test-kits`:
   `python3 -m http.server 8080 --bind 127.0.0.1`
2. In this folder: `npm install`
3. Run one spec against one start page:
   `START_PAGE=start-normal npx cypress run --browser chrome --spec cypress/e2e/t1-checkout.cy.js`
   If Cypress does not find Chrome by name, give its path: `--browser /usr/bin/google-chrome`

`START_PAGE` is the start page name without `.html`. The list is in [the main README](../README.md). `BASE_URL` changes the shop address.

The new-tab test (T8.5) uses the workaround from the Cypress FAQ: it opens the link in the same tab. It passes, but we do not count it, so our score is 5 of 6.
