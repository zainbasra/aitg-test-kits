import { test, expect } from '@playwright/test';
test('network error', async () => { throw new Error('read ECONNRESET'); });
test('wrong price', async () => { expect(59).toBe(49); });
