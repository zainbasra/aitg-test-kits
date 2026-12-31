import { defineConfig } from '@playwright/test';

export default defineConfig({
  retries: [
    { count: 2, condition: /ECONNRESET|Target crashed/ },
  ],
});
