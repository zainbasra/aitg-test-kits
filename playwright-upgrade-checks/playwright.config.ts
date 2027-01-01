import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: '.', timeout: 15000, workers: 1, reporter: 'list',
  use: { launchOptions: { executablePath: process.env.CHROME }, actionTimeout: 3000 },
});
