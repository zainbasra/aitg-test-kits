import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    // optional: CHROME=/path/to/chrome uses your own browser
    launchOptions: { executablePath: process.env.CHROME },
    baseURL: 'http://127.0.0.1:8766' },
  webServer: { command: 'node server.js', url: 'http://127.0.0.1:8766' },
});
