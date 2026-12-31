# regression-kinds: which kind of test finds which bug?

A tiny shop with 10 switchable bugs, and four kinds of regression tests with 3 tests each: unit, API, browser and screenshot.
Used for https://aitestingguide.com/regression-testing-tools/

## Run it

    npm install
    npx playwright install chromium
    npx playwright test --update-snapshots   (once, on the healthy shop)
    npx playwright test

Then switch on one bug, from 1 to 10, and run the tests again:

    BUG=6 npx playwright test                       (Mac, Linux)
    $env:BUG=6; npx playwright test                 (Windows PowerShell)

## Our result, January 1, 2027 (Playwright 1.66.1, Chrome 158, Linux, 3 runs for each bug)

| Bug | Unit | API | Browser | Screenshot |
|---|---|---|---|---|
| 1 Discount is wrong | found | found | found | - |
| 2 Empty cart is accepted | - | found | found | - |
| 3 Stock is missing in the API | - | found | - | - |
| 4 Checkout button is disabled | - | - | found | found |
| 5 Banner covers the buttons | - | - | found | found |
| 6 Price is white on white | - | - | - | found |
| 7 Product picture is broken | - | - | - | found |
| 8 Wrong order number | - | - | found | - |
| 9 Help link is dead | - | - | - | - |
| 10 Typo in the shipping note | - | - | - | found |

We wrote the shop, the bugs and the tests ourselves, so this shows the idea. It is not a measure of any product.
