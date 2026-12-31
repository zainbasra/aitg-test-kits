# Playwright interview kit

A small practice shop and the test code for https://aitestingguide.com/playwright-interview-questions/ (31 Dec 2026).
Runs only on your computer (127.0.0.1:8766). The login `demo` / `secret123` is a made-up test login.

Tested with: Playwright Test 1.66.1, Chrome for Testing 158, Node.js 22, Linux. Python: playwright 1.66.1, pytest-playwright 0.10.0.

## Run
```
npm install
npx playwright install chromium
npx playwright test tests                       # 14 passed
```
Python (keep `node server.js` running in a second window):
```
pip install pytest-playwright
playwright install chromium
python -m pytest python --base-url http://127.0.0.1:8766    # 1 passed
```

## Tests in `demo/` and `par/` show errors on purpose
| Command | What you see |
|---|---|
| `npx playwright test demo/errors.spec.ts` | strict mode, test timeout and soft assertion messages |
| `npx playwright test demo/await.spec.ts demo/await-more.spec.ts --repeat-each=10` | what a missing `await` does |
| `npx playwright test demo/retry.spec.ts --retries=2` | 1 failed, 1 flaky, 1 passed; worker numbers |
| `npx playwright test -c retry-rules.config.ts demo/retry-rules.spec.ts` | only the network error is tried again |
| `npx playwright test demo/trace.spec.ts --retries=1 --trace=on-first-retry` | which try the trace shows |
| `npx playwright test par --workers=2 --fully-parallel` | which worker runs which test |
| `npx playwright test demo/screenshot.spec.ts` (twice), then with `CHANGE=1` | first run saves a picture, the change fails |

## Our results for a missing `await` (31 Dec 2026, 10 runs each)
| Case | Result |
|---|---|
| wrong `expect`, no `await` | failed 10 of 10 (in three variants) |
| correct `expect` that needs 0.8 s, no `await` | failed 10 of 10 |
| `expect(button.isVisible()).toBeTruthy()` for a missing button | passed 2 of 10 |
| click without `await` | failed 10 of 10 |

Not tested: Firefox, WebKit, Java, C#, merging shard reports.
