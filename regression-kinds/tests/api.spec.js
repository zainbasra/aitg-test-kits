const { test, expect } = require('@playwright/test');

test('product list has all fields', async ({ request }) => {
  const res = await request.get('/api/products');
  expect(res.status()).toBe(200);
  expect(await res.json()).toContainEqual({ id: 1, name: 'Desk lamp', price: 60, stock: 5 });
});
test('order has the right total', async ({ request }) => {
  const res = await request.post('/api/orders', { data: { items: [{ id: 1, qty: 2 }] } });
  expect(res.status()).toBe(201);
  expect(await res.json()).toMatchObject({ total: 108 });
});
test('empty cart is rejected', async ({ request }) => {
  const res = await request.post('/api/orders', { data: { items: [] } });
  expect(res.status()).toBe(400);
});
