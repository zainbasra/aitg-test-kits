import { defineConfig } from '@playwright/test';

export default defineConfig({
  workers: 2,
  // optional: CHROME=/path/to/chrome uses your own browser
  use: { launchOptions: { executablePath: process.env.CHROME } },
  webServer: { command: 'node shop.js', url: 'http://127.0.0.1:8770' },
});
