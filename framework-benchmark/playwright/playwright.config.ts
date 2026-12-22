import { defineConfig, devices } from '@playwright/test';

// Playwright defaults are kept: retries 0, test timeout 30 s, expect timeout 5 s.
export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:8080/bench/v1/shop/',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
