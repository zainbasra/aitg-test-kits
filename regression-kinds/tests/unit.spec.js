const { test, expect } = require('@playwright/test');
const { total } = require('../price');

test('one product', () => { expect(total([{ price: 60, qty: 1 }])).toBe(60); });
test('10% off from $100', () => { expect(total([{ price: 60, qty: 2 }])).toBe(108); });
test('empty cart costs nothing', () => { expect(total([])).toBe(0); });
