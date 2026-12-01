import { defineConfig } from '@playwright/test';
import base from './playwright.config';
// BrowserStack Automate run of the same 5 tests. Keys come from env (GitHub secrets).
const caps = (browser: string, os: string, os_version: string) => ({
  browser,
  os,
  os_version,
  build: 'aitg-cloud-grid',
  name: 'aitg ' + browser + ' ' + os + ' ' + os_version,
  'browserstack.username': process.env.BROWSERSTACK_USERNAME,
  'browserstack.accessKey': process.env.BROWSERSTACK_ACCESS_KEY,
  'client.playwrightVersion': '1.63.0',
});
const ws = (c: object) => 'wss://cdp.browserstack.com/playwright?caps=' + encodeURIComponent(JSON.stringify(c));

export default defineConfig({
  ...base,
  workers: 1,
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', connectOptions: { wsEndpoint: ws(caps('chrome', 'Windows', '11')) } } },
    { name: 'firefox', use: { browserName: 'firefox', connectOptions: { wsEndpoint: ws(caps('playwright-firefox', 'Windows', '11')) } } },
    { name: 'webkit', use: { browserName: 'webkit', connectOptions: { wsEndpoint: ws(caps('playwright-webkit', 'OS X', 'Sequoia')) } } },
  ],
});
