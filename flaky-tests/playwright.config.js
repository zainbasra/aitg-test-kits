// Same settings as the published run (30 Nov 2026): Chromium headless, 4 workers.
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: 'tests',
  workers: 4,
  retries: Number(process.env.RETRIES || 0),
  reporter: [['list'], ['json', { outputFile: process.env.OUT || 'results/last-run.json' }]],
  use: { baseURL: process.env.BASE_URL || 'http://127.0.0.1:8777', browserName: 'chromium', headless: true },
  webServer: process.env.BASE_URL ? undefined : {
    command: 'python3 -m http.server 8777 --bind 127.0.0.1 --directory target',
    url: 'http://127.0.0.1:8777/shop/index.html',
    reuseExistingServer: true,
  },
});
