// Small practice API for the Locust and Karate guides. No dependencies.
// Run:  node server.js
// Options (environment variables):
//   PORT=4000      port to listen on
//   BUG=1          planted bug: an order of exactly $100 is charged $7 shipping
//   SLOW_MS=300    makes GET /products slow by this many milliseconds
//   FAIL_EVERY=20  every 20th POST /orders answers 500
const http = require('http'), fs = require('fs'), path = require('path');

const PORT = Number(process.env.PORT || 4000);
const BUG = process.env.BUG === '1';
const SLOW_MS = Number(process.env.SLOW_MS || 0);
const FAIL_EVERY = Number(process.env.FAIL_EVERY || 0);
const { products } = JSON.parse(fs.readFileSync(path.join(__dirname, 'products.json'), 'utf8'));
const COUPONS = { SAVE10: 0.10, HALF: 0.5 };
let orderCount = 0;

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function createOrder(body, res) {
  orderCount++;
  if (FAIL_EVERY && orderCount % FAIL_EVERY === 0) return send(res, 500, { error: 'Order service failed' });
  if (!Array.isArray(body.items) || !body.items.length) return send(res, 400, { error: 'items is required' });
  let subtotal = 0;
  for (const item of body.items) {
    const p = products.find((x) => x.id === item.id);
    if (!p) return send(res, 400, { error: 'Unknown product ' + item.id });
    if (!Number.isInteger(item.qty) || item.qty < 1) return send(res, 400, { error: 'qty must be 1 or more' });
    if (item.qty > p.stock) return send(res, 409, { error: 'Not enough stock for ' + p.name });
    subtotal += p.price * item.qty;
  }
  if (body.coupon && !COUPONS[body.coupon]) return send(res, 400, { error: 'Coupon is not valid' });
  const discount = body.coupon ? Math.round(subtotal * COUPONS[body.coupon] * 100) / 100 : 0;
  const net = subtotal - discount;
  // The rule is "free shipping from $100". The planted bug uses > in place of >=.
  const free = BUG ? net > 100 : net >= 100;
  const shipping = free ? 0 : 7;
  send(res, 201, { id: 'API-' + (1000 + orderCount), subtotal, discount, shipping, total: net + shipping });
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { status: 'ok' });
  if (req.method === 'GET' && url.pathname === '/products') {
    const cat = url.searchParams.get('cat');
    const list = cat ? products.filter((p) => p.cat === cat) : products;
    return setTimeout(() => send(res, 200, { count: list.length, products: list }), SLOW_MS);
  }
  const m = url.pathname.match(/^\/products\/(\d+)$/);
  if (req.method === 'GET' && m) {
    const p = products.find((x) => x.id === Number(m[1]));
    return p ? send(res, 200, p) : send(res, 404, { error: 'Product not found' });
  }
  if (req.method === 'POST' && url.pathname === '/orders') {
    let raw = '';
    req.on('data', (c) => { raw += c; });
    req.on('end', () => {
      let body;
      try { body = JSON.parse(raw); } catch { return send(res, 400, { error: 'Body must be JSON' }); }
      createOrder(body || {}, res);
    });
    return;
  }
  send(res, 404, { error: 'Not found' });
}).listen(PORT, '127.0.0.1', () => console.log(`API on http://127.0.0.1:${PORT} bug=${BUG} slow=${SLOW_MS} failEvery=${FAIL_EVERY}`));
