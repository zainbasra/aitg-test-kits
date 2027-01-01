# Playwright upgrade checks: 1.64, 1.65 and 1.66

Small tests that show what the breaking changes do. For https://aitestingguide.com/playwright-1-65-breaking-changes/ and https://aitestingguide.com/playwright-1-66-breaking-changes/

## Run it

```
bash run-checks.sh 1.64.1
bash run-checks.sh 1.65.2
bash run-checks.sh 1.66.1
```

You need Node.js 22 or newer. The script installs the Playwright version that you write. Compare the output of two versions.

`locateOnlyVisible` exists only since 1.66, so that test fails in older versions.

Some tests fail on purpose: a red test shows the breaking change. `class-fixed.spec.ts` is the repaired page object.

## Our result

`results.csv`: January 2, 2027, Chrome 158 on Linux, three full runs with the same result. The blob reporter and the test location were checked by hand, not by this script.

Not tested: Firefox, WebKit, Python, Java, .NET, Bun.
