const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:8790', viewport: { width: 520, height: 760 } },
  webServer: { command: 'node server.js', url: 'http://127.0.0.1:8790', reuseExistingServer: true },
});
