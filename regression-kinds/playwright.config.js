const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  workers: 1,
  timeout: 8000,
  expect: { timeout: 3000 },
  use: { baseURL: 'http://127.0.0.1:8099' },
  webServer: { command: 'node server.js', url: 'http://127.0.0.1:8099', reuseExistingServer: false },
});
