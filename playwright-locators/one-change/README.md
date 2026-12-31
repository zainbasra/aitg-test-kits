# Playwright locators: cheat sheet and one change at a time

Test code for https://aitestingguide.com/playwright-locators/ (31 Dec 2026). Runs only on your computer (127.0.0.1:8770).
Tested with: Playwright Test 1.66.1, Chrome for Testing 158, Node 22, Linux.

## Run
```
npm install
npx playwright install chromium
npx playwright test cheat.spec.ts      # 35 passed: the 32 lines of the cheat sheet and 3 extra checks
npx playwright test change.spec.ts     # writes the results to change.jsonl
```
`change.spec.ts` always "passes". It does not judge, it only notes what happened: `right`, `fail` or `WRONG <product>`.

## Our result (3 runs, always the same)
9 ways to find the "Add to cart" button of one product. 8 versions of the page, each with one change.

| Locator | Still right after |
|---|---|
| test id, id, class, text in the card | 7 of 8 changes |
| role with name, any button in the card, XPath with text | 6 of 8 |
| position `nth(2)` | 5 of 8, clicked a wrong product when the order changed |
| long CSS path | 4 of 8, clicked a wrong product when the order changed |

The older rename test in the folder above gives the same result on 1.66.1 as on 1.63.0: 25 passed, 5 failed.

Not tested: Firefox, WebKit, Python, Java, C#, closed shadow DOM.
