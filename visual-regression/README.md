# Visual regression testing with Playwright: small kit

Code for https://aitestingguide.com/visual-regression-testing/ (31 Dec 2026). The practice page runs only on your computer (127.0.0.1:8790).

Tested with: Playwright 1.66.1, Chrome for Testing 158, Node.js 22, Linux.

## Try it
```
npm install
npx playwright install chromium
npx playwright test                       # first run: saves the baselines and fails on purpose
npx playwright test                       # second run: passes
CARD="/?noise=banner,clock&bug=price" npx playwright test card      # wrong price: fails, see test-results
npx playwright test --update-snapshots    # only after you looked at the pictures
```
Bugs you can switch on: `price`, `color`, `padding`, `hidden`.

## The noise test (noise-test/)
Seven harmless things that move or change, four setups, 5 baselines with 4 comparisons each. False alarms out of 20:

| Noise | Simple screenshot | toHaveScreenshot | + wait | + wait + mask |
|---|---|---|---|---|
| CSS animation | 18 | 0 | 0 | 0 |
| Number changes all the time | 20 | no baseline possible | no baseline possible | 0 |
| Late banner | 2 | 7 | 0 | 0 |
| Late image | 0 | 0 | 0 | 0 |
| Late web font | 0 | 0 | 0 | 0 |
| Clock | 20 | 20 | 20 | 0 |
| Random picture | 16 | 13 | 15 | 0 |

Late banner and random picture depend on chance, so your numbers will differ.
```
FONT=/path/to/any-font.ttf node server.js
cd noise-test
BASE=1 npx playwright test --update-snapshots
npx playwright test --update-snapshots=none
```
Not tested: Firefox, WebKit, Windows, Mac, AI tools.
