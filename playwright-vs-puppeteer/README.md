# Playwright vs Puppeteer: click traps and speed
Article: https://aitestingguide.com/playwright-vs-puppeteer/

1. `npm install`, then `npx playwright install chromium` and `npx puppeteer browsers install chrome`
2. Window 1: `node server.js`
3. Window 2: `node traps.js` (eight small pages that make a click go wrong, and a control page; takes about 90 seconds)
4. `node speed.js pw` and `node speed.js pp` (memory works on Linux only), `node extra.js pw` and `node extra.js pp`

To use the same Chrome for both tools, set CHROME to its path. We did that.

Our runs, January 1, 2027: Playwright 1.66.1, Puppeteer 26.3.0, Chrome for Testing 158.0.8127.88, headless, Node.js 22.23.5, Linux, 2 CPUs. Round 0 in results-speed.txt is the warm-up and does not count. The extra runs were added later, to explain differences from the first runs. We repeated them once from the start, because the cloud machine restarted in the middle; the file holds the complete second set.
