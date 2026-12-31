# Framework benchmark: the code behind the results

Test code for the [test automation framework benchmark](https://aitestingguide.com/test-automation-framework-benchmark/) on AI Testing Guide: Playwright, Selenium, Cypress, WebdriverIO, Puppeteer and TestCafe on the same 8 tasks. The tasks and rules are on the [benchmark page](https://demo.aitestingguide.com/bench.html).

## Run it

1. Serve the practice shop. From the root of this repository:

   ```bash
   cd demo-shop
   python3 -m http.server 8080 --bind 127.0.0.1
   ```

2. Open a tool folder and follow its README. For example:

   ```bash
   cd framework-benchmark/playwright
   npm install
   npx playwright install chromium
   START_PAGE=start-idonly npx playwright test t1-checkout
   ```

   On Windows PowerShell, set the start page first: `$env:START_PAGE="start-idonly"`

## Which start page belongs to which task?

| Task | Test file | START_PAGE | A good result |
|---|---|---|---|
| 1. Checkout | t1 | `start-normal` | Pass |
| 2. Failing order | t2 | `start-normal` | Pass |
| 3. Replays | t1, 10 times on each page | `start-normal`, then `start-timing` | 10 of 10 |
| 4. Button id changes | t1 | `start-idonly` | Pass |
| 5. Button text and id change | t1 | `start-rename` | Pass |
| 6. Wrong shipping charge | t6 free shipping | `start-bugtotal` | The test fails |
| 6. Disabled Place order button | t1 | `start-bugorder` | The test fails |
| 6. Wrong product link | t6 product link | `start-buglink` | The test fails |
| 7. Visual changes | t7 (Playwright and the WebdriverIO add-on) | baseline on `start-normal`, then `start-look` and `start-shift` | `start-look` is flagged, `start-shift` is not |
| 8. Tricky page parts | t8 | `start-normal` | 6 of 6 |
| Extra: failed API call | extra api | `start-apierror` | The test fails |

In Task 6 and the API check, a failing test means the bug was caught.

## Our results (21 and 22 December 2026)

| Task | Playwright 1.66.1 | Selenium 4.55.0 | Cypress 16.6.0 | WebdriverIO 10.2.0 | Puppeteer 26.3.0 | TestCafe 3.7.9 |
|---|---|---|---|---|---|---|
| 1 | Pass | Pass | Pass | Pass | Pass | Pass |
| 2 | Pass | Pass | Pass | Pass | Pass | Pass |
| 3, normal | 10 of 10 | 10 of 10 | 10 of 10 | 10 of 10 | 10 of 10 | 10 of 10 |
| 3, slow | 10 of 10 | 10 of 10 | 9 of 10, 1 stopped by our own time limit | 10 of 10 | 10 of 10 | 10 of 10 |
| 4 | Pass | Fail | Fail | Pass | Pass | Fail |
| 5 | Fail | Fail | Fail | Fail | Fail | Fail |
| 6 | 3 of 3 | 3 of 3 | 3 of 3 | 3 of 3 | 3 of 3 | 3 of 3 |
| 7 | Flagged, 1 of 3 changes marked | Not in product | Not in product | Not in product | Not in product | Not in product |
| 8 | 6 of 6 | 6 of 6 | 5 of 6 | 6 of 6 | 6 of 6 | 5 of 6 |
| API check | Caught | Not caught by default | Caught | Caught, second method | Caught | Caught |

Headless Chrome on Ubuntu 24.04. Your times will differ, and we make no speed claims.

**Task 4 shows the locator, not the tool.** `t1-swap-locator` in every folder except Cypress is the same test with a different locator. With it, the Task 4 result flips in all five.

## What is different from the scored runs?

- The scored runs used neutral copies of these start pages, so that AI tools cannot read the answer from a page name. The shop behaves the same, apart from a banner that names the switches. The page list and the raw logs will be shared after the first round of AI tools.
- One Playwright helper line (`tests/start-page.ts`) accepts the longer address of the public start pages.
- Saved screenshots are not included. Make your own baseline first.
- **Task 7 does not reproduce exactly on the public start pages.** The banner that names the switches is part of the screenshot, so both `start-look` and `start-shift` are flagged. Our scored result comes from the neutral pages.

## Did we check this kit?

Yes, on 22 December 2026, on the public start pages with Chrome for Testing 158 on Linux. Playwright, Selenium, WebdriverIO, Puppeteer and TestCafe gave the same pass and fail results as the table above for Tasks 1, 2, 4, 5, 6, 8 and the API check. We ran the 10 slow replays again only with Playwright (10 of 10). **We could not run the Cypress folder in that environment,** because the Cypress app download was blocked. Its scored runs used the same test code. Later that day, we ran it in the official Docker image `cypress/included:16.6.0` with the same results, and with 10 of 10 slow replays.

**Correction, December 31, 2026:** our TestCafe check `extra-api.js` was unreliable. It also failed on a healthy shop, in 3 of 10 runs, because the script read the first request too early. The mistake was in our script, not in TestCafe. The corrected file passed 10 of 10 on the healthy shop and failed 10 of 10 on the broken one.

### Locator swap, Task 4

| Tool | Finds the button by text | Finds it by id or test id |
|---|---|---|
| Playwright | 4 of 4 passed | 0 of 4 passed |
| Selenium | 3 of 3 passed | 0 of 3 passed |
| WebdriverIO | 3 of 3 passed | 0 of 3 passed |
| Puppeteer | 3 of 3 passed | 0 of 3 passed |
| TestCafe | 3 of 3 passed | 0 of 3 passed |

Cypress was not swapped.

What happens if only the text changes? See [text-only](text-only/README.md).

Found a setup mistake? Open an issue or write to hello@aitestingguide.com. We will check it and run it again if needed.
