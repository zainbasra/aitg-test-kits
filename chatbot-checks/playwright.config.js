const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests',
  retries: 0,
  expect: { timeout: 3000 },
  use: { baseURL: 'http://127.0.0.1:8077', testIdAttribute: 'data-test' },
  webServer: { command: 'node server.js', url: 'http://127.0.0.1:8077' },
});
