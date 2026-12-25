# cloud-grid: one suite for every browser cloud (AITG, Dec 2026)
Five Playwright tests on the public AITG Demo Shop (https://demo.aitestingguide.com/shop/):
1 buy flow ($56.00 total + order number), 2 bad postcode rejected, 3 empty cart cannot check out, 4 reset empties cart, 5 renamed button found by role.
Used for the AITG article "BrowserStack alternatives". Same tests, same browsers (Chrome, Firefox, Safari/WebKit). Free GitHub route: 3 repeats per browser. BrowserStack: 1 run per browser. Sauce Labs: single runs, repeated after setup fixes.
Run locally: `npm install && npx playwright install && npx playwright test`.
Dry run 1 Dec 2026: 5/5 pass on Chromium (Playwright 1.63.0) against a local copy.
