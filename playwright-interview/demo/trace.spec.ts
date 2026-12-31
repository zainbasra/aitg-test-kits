import { test, expect } from './fixtures';
test('t1 flaky', async ({ shopPage }, info) => { expect(info.retry).toBe(1); });
test('t2', async ({ shopPage }) => {}); test('t3', async ({ shopPage }) => {});
