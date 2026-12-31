# Extra check: only the text of the button changes

Checked on December 31, 2026. This is not part of the scored benchmark, and the frozen benchmark shop does not change.

`make_shop.py` makes a copy of the practice shop with one more start page, `start-textonly`. There, "Add to cart" becomes "Add to basket", but the id and the test id stay the same.

1. From the root of this repository: `python3 framework-benchmark/text-only/make_shop.py`
2. `cd demo-shop-textonly`, then `python3 -m http.server 8080 --bind 127.0.0.1`
3. In a tool folder, run `t1-checkout` and `t1-swap-locator` with `START_PAGE=start-normal`, `start-idonly` and `start-textonly`

## Our result

Playwright, Selenium, WebdriverIO, Puppeteer and TestCafe, three runs each. All five gave the same result.

| Finds the button by | Nothing changes | Only the id changes | Only the text changes |
|---|---|---|---|
| Text | 15 of 15 passed | 15 of 15 passed | 0 of 15 passed |
| Id or test id | 15 of 15 passed | 0 of 15 passed | 15 of 15 passed |

`playwright/tests/t1-text-or-id.spec.ts` accepts the text or the test id. It passed 3 of 3 on each of these three pages, and failed 3 of 3 on `start-rename`, where both change.

Not tested: Cypress, because its app download was blocked in our workspace.
