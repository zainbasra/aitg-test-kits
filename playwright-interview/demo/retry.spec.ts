import { test, expect } from '@playwright/test';
test('fails once, then passes', async ({}, info) => { console.log('worker', info.workerIndex); expect(info.retry).toBe(1); });
test('always fails', async ({}, info) => { console.log('worker', info.workerIndex); expect(1).toBe(2); });
test('passes', async ({}, info) => { console.log('worker', info.workerIndex); });
