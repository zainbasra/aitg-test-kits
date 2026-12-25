# Playwright Test baseline

Tests for the AITG Demo Shop, served locally. No retries, default timeouts.

1. Serve the shop from the `demo-shop/` folder of `aitg-test-kits`:
   `python3 -m http.server 8080 --bind 127.0.0.1`
2. In this folder: `npm install`, then `npx playwright install chromium`
3. Run one test against one start page:
   `START_PAGE=start-normal npx playwright test t1-checkout --reporter=list`
4. Repeat a test: add `--repeat-each=10 --workers=1`
5. Visual test: make the baseline first with `--update-snapshots`, then run without it.

`START_PAGE` is the start page name without `.html`. The list is in [the main README](../README.md). `BASE_URL` changes the shop address.
