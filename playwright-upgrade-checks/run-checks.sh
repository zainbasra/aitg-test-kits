#!/bin/bash
# Usage: bash run-checks.sh 1.66.1
# Optional: CHROME=/path/to/chrome uses your own Chrome. Without it, Playwright downloads Chromium.
v=${1:-1.66.1}
npm i --no-save -s @playwright/test@$v || exit 1
[ -z "$CHROME" ] && npx playwright install chromium
npx playwright --version
echo "== Page object with a class field"; npx playwright test class-field | grep -E "passed|failed|TypeError"
echo "== Actions in an inert part"; npx playwright test inert | grep -E "✓|✘|ok |x "
echo "== Values"; npx playwright test values | grep "@@"
npx playwright test exact-body | grep "@@"
echo "== More checks for 1.66"; npx playwright test new-in-166 visible | grep "@@"
echo "== Sharded run without tests"; npx playwright test values --shard=1/2 --grep nothinghere > /dev/null 2>&1; echo "exit code $?"
echo "== CSS import without the file"; npx playwright test css-missing > /dev/null 2>&1; echo "exit code $?"
