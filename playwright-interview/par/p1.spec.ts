import { test } from '@playwright/test';
for (const n of ['a','b','c']) test('p1 '+n, async ({}, i) => { console.log('p1 '+n+' worker '+i.parallelIndex); await new Promise(r=>setTimeout(r,300)); });
