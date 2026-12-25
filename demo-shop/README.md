# AITG Demo Shop (v3.1.0)

A free fake shop for practising test automation: Playwright, Selenium, Cypress, codeless tools and AI test agents.
Live copy: https://demo.aitestingguide.com/ · used for the hands-on tests on [AI Testing Guide](https://aitestingguide.com/).

Fake data only. Static HTML and JavaScript: nothing is sent to a server, and the cart, orders and login live in your browser.

## Run it locally
Any static server works, for example:
```bash
cd demo-shop
npx serve .        # or: python -m http.server 8080
```
Then open http://localhost:3000/ (or :8080). Use a server rather than opening the files directly: from a `file://` path the shop skips the product API and uses its built-in product list.

## What's in this folder
- `index.html`: home page with 10 practice exercises and their expected results.
- `bench.html`: the AITG Benchmark v1, the 8 tasks every reviewed tool runs, with the fairness rules.
- `shop/`: the shop itself.
- `shop/api/products.json`: the product list the shop loads (12 products).
- `shop/start-*.html`: one start page per scenario (see below).
- `bench/v1/shop/`: a frozen copy of the shop for benchmark runs, so results stay comparable.
- `bench/v1.1/shop/`: the v1.1 copy for AI tool runs (21 Dec 2026): neutral start pages (`go-xxxx.html`) and a quiet mode that hides the switch banner and list, so a tool is not told which scenario is on. The page-to-scenario list is published with the first results; its SHA-256 is on `bench.html`.

## What you can test
- Login: `demo@aitg.test` / `Demo123!`, a wrong password, and a locked account `locked@aitg.test`.
- Products: search, category filter, sort, in-stock filter (12 products, one sold out).
- Product API: the product list loads from `shop/api/products.json`, so you can practise API checks and network assertions.
- Cart: quantity, remove, coupons `SAVE10` and `HALF`, free shipping from $100 after discount, confirm dialog to clear.
- Checkout: validation on every field, order number, order history.
- Test lab (`shop/lab.html`): late element, in-page modal, iframe, shadow-DOM button, new-tab link, random id per load, sortable table, file picker.
- Most elements have a `data-testid`.

## Test switches
Add to the address, or use `shop/switches.html` (saved in localStorage). All switches are off by default.

| Switch | Effect |
|---|---|
| `?delay=1` | Slow loading (1.5 s) |
| `?flaky=1` | Random load time 0-3 s |
| `?rename=1` | "Add to cart" becomes "Add to basket", with a new id and test id |
| `?idonly=1` | "Add to cart" keeps its text, but its id and test id change |
| `?look=1` | Visual change: near-white price, square cards, green button |
| `?shift=1` | Late promo banner shifts the layout |
| `?bugtotal=1` | Seeded bug: an order of exactly $100 is charged $7 shipping |
| `?bugorder=1` | Seeded bug: the Place order button stays disabled |
| `?buglink=1` | Seeded bug: the Mechanical keyboard link opens the Webcam HD page |
| `?apierror=1` | The product request returns 404 and the page shows an error instead of products |
| `?a11ybug=1` | The search box and filters lose their labels; prices turn low contrast |

"Reset shop" in the footer clears cart, orders, login and switches.

## Start pages
For tools that can't change a saved test's start link, each scenario has its own start page that sets every switch: `shop/start-normal.html`, `start-timing.html` (slow and flaky), `start-delay.html`, `start-flaky.html`, `start-rename.html`, `start-idonly.html`, `start-look.html`, `start-shift.html`, `start-bugtotal.html`, `start-bugorder.html`, `start-buglink.html`, `start-apierror.html` and `start-a11ybug.html`. The frozen copy in `bench/v1/shop/` has the same start pages.

`shop/start.html` is an older start page kept as it is, because saved tests from earlier runs use it.

## Rules for the live copy
Keep load light: no load tests, scanners or bots. For security practice use a local app such as OWASP Juice Shop.

## Changelog
- 3.1.0 (13 Dec 2026): 3 seeded-bug switches (bugtotal, bugorder, buglink), a failing-API switch (apierror), an accessibility-issues switch (a11ybug), product list from a JSON API, a start page per scenario, the AITG Benchmark page with a frozen shop copy, and a new home page with 10 exercises. Everything new is off by default; all 3.0.0 behavior is unchanged.
- 3.0.0 (23 Nov 2026): first public version.

MIT licence, like the rest of this repository.
