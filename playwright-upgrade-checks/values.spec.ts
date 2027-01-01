import { test, chromium, expect } from '@playwright/test';
import { serve, echo } from './server';
const say = (k: string, v: any) => console.log('@@' + k + ' ' + JSON.stringify(v));
test('cookies', async ({ context }) => {
  await context.addCookies([{ name: 'a', value: '1', domain: '127.0.0.1', path: '/api' }]);
  say('cookie /api asked for /apiv2', (await context.cookies('http://127.0.0.1/apiv2')).length);
  await context.clearCookies();
  await context.addCookies([{ name: 'h', value: '1', url: 'http://example.test/' }]);
  say('host cookie asked for subdomain', (await context.cookies('http://sub.example.test/')).length);
  await context.clearCookies();
  await context.addCookies([{ name: 'p', value: '1', url: 'https://example.test/api/login' }]);
  say('path of cookie added with url', (await context.cookies())[0].path);
});
test('names', async ({ page }) => {
  await page.setContent('<button><details><summary>Menu</summary>secret</details></button>');
  say('name with closed details', await page.locator('body').ariaSnapshot());
  say('getByRole Menu secret', await page.getByRole('button', { name: 'Menu secret' }).count());
  await page.setContent('<label>Email <input required></label>');
  say('required field', await page.locator('body').ariaSnapshot());
  let r = 'pass'; try { await expect(page.locator('body')).toMatchAriaSnapshot('- text: Email\n- textbox "Email"', { timeout: 1000 }); } catch { r = 'fail'; }
  say('old snapshot without [required]', r);
  await page.setContent('<select><option label="United States">US</option></select>');
  say('option label', await page.locator('body').ariaSnapshot());
  say('getByRole option US', await page.getByRole('option', { name: 'US', exact: true }).count());
});
test('api params', async ({ request }) => {
  const s = await serve(echo);
  say('params string', (await (await request.get(s.url + '/list?page=1', { params: 'sort=name' })).json()).url);
  say('params object', (await (await request.get(s.url + '/list?page=1', { params: { sort: 'name' } })).json()).url);
  say('broken json body', (await (await request.post(s.url + '/x', { headers: { 'content-type': 'application/json;charset=UTF-8' }, data: '{broken' })).json()).body);
  s.close();
});
test('proxy credentials', async () => {
  let seen: any = null;
  const proxy = await serve((q, r) => { if (q.url!.includes('site.test')) { if (q.headers.authorization) seen = Buffer.from(q.headers.authorization.split(' ')[1], 'base64').toString(); r.writeHead(401, { 'www-authenticate': 'Basic realm="site"' }); } else r.writeHead(404); r.end(); });
  const b = await chromium.launch({ executablePath: process.env.CHROME, proxy: { server: proxy.url, username: 'proxyuser', password: 'pw' } });
  const p = await b.newPage(); await p.goto('http://site.test/').catch(() => {});
  say('website got proxy login', seen); await b.close(); proxy.close();
});
test('wait', async ({ page }) => {
  await page.setContent('<p>x</p>'); const l: any = page.locator('p');
  if (!l.waitForFunction) return say('locator.waitForFunction async false', 'no such method');
  let r = 'passed at once'; try { await l.waitForFunction(async () => false, undefined, { timeout: 1500 }); } catch (e: any) { r = e.message.split('\n')[0]; }
  say('locator.waitForFunction async false', r);
});
test('wait page', async ({ page }) => {
  let r = 'passed at once'; try { await page.waitForFunction(async () => false, undefined, { timeout: 1500 }); } catch (e: any) { r = e.message.split('\n')[0]; }
  say('page.waitForFunction async false', r);
});
test('unslotted', async ({ page }) => {
  await page.setContent('<button>Save<x-a>old hint</x-a></button><script>customElements.define("x-a", class extends HTMLElement { constructor() { super(); this.attachShadow({ mode: "open" }).innerHTML = "<i></i>"; } })</script>');
  say('getByRole exact Save, hidden text in button', await page.getByRole('button', { name: 'Save', exact: true }).count());
});
test('snap option', async ({ page }) => {
  await page.setContent('<select><option label="United States">US</option></select>');
  let r = 'pass'; try { await expect(page.locator('body')).toMatchAriaSnapshot('- combobox:\n  - option "US"', { timeout: 1000 }); } catch { r = 'fail'; }
  say('old snapshot with option US', r);
  await page.setContent('<label>Email <input required></label>');
  r = 'pass'; try { await expect(page.locator('body')).toMatchAriaSnapshot('- /children: equal\n- text: Email\n- textbox "Email"', { timeout: 1000 }); } catch { r = 'fail'; }
  say('strict old snapshot without [required]', r);
});
