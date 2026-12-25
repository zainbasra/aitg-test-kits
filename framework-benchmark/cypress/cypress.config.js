const { defineConfig } = require('cypress')

// Cypress defaults are kept: retries 0, defaultCommandTimeout 4 s.
module.exports = defineConfig({
  expose: { startPage: process.env.START_PAGE },
  e2e: {
    baseUrl: process.env.BASE_URL || 'http://127.0.0.1:8080/bench/v1/shop/',
    supportFile: false,
  },
})
