import { defineConfig } from '@playwright/test';
import base from './playwright.config';
// TestMu AI (LambdaTest) run of the same 5 tests. Keys come from env (GitHub secrets).
const caps = (browserName: string, platform: string) => ({
  browserName,
  browserVersion: 'latest',
  'LT:Options': {
    platform,
    build: 'aitg-cloud-grid',
    name: 'aitg ' + browserName + ' ' + platform,
    user: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    video: true,
    console: true,
  },
});
const ws = (c: object) => 'wss://cdp.lambdatest.com/playwright?capabilities=' + encodeURIComponent(JSON.stringify(c));

export default defineConfig({
  ...base,
  workers: 1,
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', connectOptions: { wsEndpoint: ws(caps('Chrome', 'Windows 11')) } } },
    { name: 'firefox', use: { browserName: 'firefox', connectOptions: { wsEndpoint: ws(caps('pw-firefox', 'Windows 11')) } } },
    { name: 'webkit', use: { browserName: 'webkit', connectOptions: { wsEndpoint: ws(caps('pw-webkit', 'MacOS Ventura')) } } },
  ],
});
