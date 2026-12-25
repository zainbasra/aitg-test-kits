import { defineConfig, devices } from '@playwright/test';
// Same 5 tests for every service in the BrowserStack-alternatives test (AITG, Dec 2026).
// Target: the public AITG Demo Shop. Override with BASE_URL for a local copy.
const baseURL = process.env.BASE_URL ?? 'https://demo.aitestingguide.com/shop/';
export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'results.json' }]],
  use: { baseURL, trace: 'off', screenshot: 'only-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
