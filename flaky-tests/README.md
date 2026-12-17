# Flaky tests kit (AI Testing Guide)

Reproduce the study behind https://aitestingguide.com/flaky-tests/ : the same check written three ways, run many times against a page whose load time is random, with and without Playwright retries.

## What is in this folder
| Path | What it is |
|---|---|
| `tests/flaky.spec.js` | The three tests from the article. All check "12 product cards are on the page"; only the wait differs. A = hard wait 1 s, B = web-first assertion with a 2 s timeout, C = web-first assertion with the default 5 s timeout. |
| `playwright.config.js` | Chromium headless, 4 workers, retries from `RETRIES`, list + JSON reporters, starts a local static server for `target/`. |
| `target/shop/` | AITG Demo Shop v3.0.0 products page (`index.html`, `app.js`, `style.css`), copied from this repo at commit `3f40477` (23 Nov 2026), the version used in the published run. `app.js` sha256 starts `9c62dfa1586ad9e4` (27,029 bytes). |
| `summarize.js` | Turns Playwright JSON reports into counts: passed first try, flaky (passed on a retry), failed (all tries failed), browser attempts. |
| `results/verification-2026-12-17/` | A full re-run of this kit on 17 Dec 2026 (JSON reports + summary). See below. |

## The switch
`?flaky=1` makes the product list appear after a random 0 to 3,000 ms (`Math.floor(Math.random() * 3000)` in `app.js`). `?flaky=0` gives a fixed 300 ms. The tests read `FLAKY=1` or `FLAKY=0` from the environment.

## Run it
Needs Node 18+ and Python 3 (for the local static server).
```
npm install
npx playwright install chromium
npm run control          # FLAKY=0, no retries, 40 runs of each test
npm run flaky            # FLAKY=1, no retries, 40 runs of each test
npm run flaky:retries    # FLAKY=1, --retries=2, 40 runs of each test
npm run b-only           # test B only, 20 runs, --retries=2
npm run b-only:fail-on-flaky   # same, with --fail-on-flaky-tests
npm run summary
```
On Windows use Git Bash or WSL for the `FLAKY=... RETRIES=...` syntax, or set the variables first. To run against the hosted demo shop instead of the local copy: `BASE_URL=https://demo.aitestingguide.com npm run flaky` (note: the hosted shop is now v3.1.0).

## Published results (from the article, 30 Nov 2026)
Playwright 1.63.0, Chromium headless (the run-1 notes record build 158.0.8127.36), 4 workers, cloud Linux container. Two runs of 40 per cell (about 12:45 and 23:40 PKT), so each cell is out of 80.

| Setup | A: hard wait 1 s | B: wait up to 2 s | C: wait up to 5 s |
|---|---|---|---|
| Normal page (fixed 0.3 s) | 80 of 80 passed | 80 of 80 | 80 of 80 |
| Flaky page, no retries | 29 of 80 passed (51 failed) | 57 of 80 (23 failed) | 80 of 80 |
| Flaky page, 2 retries | 61 of 80 in the end (26 only on a retry), 19 failed all 3 tries | 79 of 80 (28 only on a retry), 1 failed all 3 | 80 of 80 |

Per run (from our run records): no retries, A 15/40 then 14/40 passed, B 30/40 then 27/40. With 2 retries: A 21 first try + 11 flaky + 8 failed, then 14 + 15 + 11; B 25 + 14 + 1, then 26 + 14 + 0. Suite time with retries: 66.8 -> 92.6 s (run 1), 64.7 -> 96.9 s (run 2).

The original Playwright JSON reports from 30 Nov were not kept (the runs happened in a temporary container). The numbers above come from our run notes written at the time. That is why this kit includes a fresh, complete re-run with all raw reports.

## Verification re-run (17 Dec 2026, this kit, unchanged tests)
Playwright 1.63.0 and 4 workers (both recorded in the JSON reports), Chromium headless, Linux x86_64 cloud container, local copy of Demo Shop v3.0.0. Raw JSON reports in `results/verification-2026-12-17/`. The Chromium build (158.0.8127.88) and CPU count (2) are not recorded in the reports; they were measured in the same container after the run (17 Dec 2026, 18:20 UTC).

| Setup | A: hard wait 1 s | B: wait up to 2 s | C: wait up to 5 s | Wall time |
|---|---|---|---|---|
| Normal page, no retries (40 each) | 40 of 40 | 40 of 40 | 40 of 40 | 37.9 s |
| Flaky page, no retries (40 each) | 11 of 40 passed (29 failed) | 31 of 40 (9 failed) | 40 of 40 | 66.9 s |
| Flaky page, 2 retries (40 each) | 14 first try, 17 flaky, 9 failed all 3; 81 attempts | 28 first try, 11 flaky, 1 failed all 3; 56 attempts | 40 first try | 101.2 s |
| Test B only, 2 retries (20 runs) | - | 10 first try, 9 flaky, 1 failed; exit code 1 | - | 26.0 s |
| Test B only, 2 retries + `--fail-on-flaky-tests` (20 runs) | - | 15 first try, 4 flaky, 1 failed; exit code 1 | - | 22.1 s |

The pattern matches the published study: the hard wait fails most often, the short web-first wait fails less often, the default web-first wait never fails, and retries hide most failures but not all.

## Read the numbers carefully
- The load time is random, so every run gives slightly different counts. 40 or 80 runs per cell make the percentages rough.
- Exit codes for the "test B only" runs are a matter of luck. When every B failure recovers on a retry, Playwright exits 0 with flaky tests in the report (our 1 Dec run: 15 passed, 5 flaky, 0 failed, exit 0). When one B run fails all three tries, as in the 17 Dec re-run, it exits 1 anyway. `--fail-on-flaky-tests` makes the exit code 1 whenever any test is flaky, which removes the luck.
- One tiny static page and one cause of flakiness (random load time). Not tested: test order dependence, shared test data, animations, network problems, parallel-state races, real CI machines.
- Times come from a shared cloud container and are not a benchmark.

## Licence
Same as this repository (see the root LICENSE).
