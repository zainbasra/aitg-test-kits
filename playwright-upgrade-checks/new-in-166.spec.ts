import { test, expect } from '@playwright/test';
import { serve, echo } from './server';
const say = (k: string, v: any) => console.log('@@' + k + ' ' + JSON.stringify(v));
const run = async (f: () => Promise<any>) => { try { await f(); return 'pass'; } catch (e: any) { return 'fail: ' + e.message.split('\n')[0]; } };
test('cookie reach', async ({ context }) => {
  await context.addCookies([{ name: 'p', value: '1', url: 'https://example.test/api/login' }]);
  say('cookie found for /api', (await context.cookies('https://example.test/api')).length);
  say('cookie found for /api/orders', (await context.cookies('https://example.test/api/orders')).length);
});
test('wait', async ({ page }) => {
  await page.setContent('<p>x</p>'); const l: any = page.locator('p');
  say('locator.waitForFunction rejected promise', await run(() => l.waitForFunction(async () => { throw new Error('boom'); }, undefined, { timeout: 1500 })));
  say('locator.waitForFunction plain false', await run(() => l.waitForFunction(() => false, undefined, { timeout: 1500 })));
  say('page.waitForFunction rejected promise', await run(() => page.waitForFunction(async () => { throw new Error('boom'); }, undefined, { timeout: 1500 })));
});
test('ai links', async ({ page }) => {
  const s = await serve((q, r) => { r.setHeader('content-type', 'text/html'); r.end('<a href="/docs/start">Start</a>'); });
  await page.goto(s.url + '/docs/');
  say('ai snapshot link', String(await (page.locator('body') as any).ariaSnapshot({ mode: 'ai' })).replace(/:\d{4,5}/g, ':PORT'));
  say('normal snapshot link', String(await page.locator('body').ariaSnapshot()).replace(/:\d{4,5}/g, ':PORT'));
  s.close();
});
test('required only aria', async ({ page }) => {
  await page.setContent('<input aria-label="City" aria-required="true">');
  say('aria-required', await page.locator('body').ariaSnapshot());
  say('new snapshot [required]', await run(() => expect(page.locator('body')).toMatchAriaSnapshot('- textbox "City" [required]', { timeout: 800 })));
  await page.setContent('<input aria-label="City">');
  say('[required] when the field lost it', await run(() => expect(page.locator('body')).toMatchAriaSnapshot('- textbox "City" [required]', { timeout: 800 })));
});
