import { test } from '@playwright/test';
import { serve, echo } from './server';
test('buffer', async ({ request }) => { const s = await serve(echo); console.log('@@', (await (await request.post(s.url + '/x', { headers: { 'content-type': 'application/json;charset=UTF-8' }, data: Buffer.from('{broken', 'utf8') })).json()).body); s.close(); });
