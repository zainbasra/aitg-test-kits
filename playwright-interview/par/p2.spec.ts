import { test } from '@playwright/test';
for (const n of ['a','b','c']) test('p2 '+n, async ({}, i) => { console.log('p2 '+n+' worker '+i.parallelIndex); await new Promise(r=>setTimeout(r,300)); });
