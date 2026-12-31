const http = require('http');
const { total } = require('./price');
const BUG = process.env.BUG || '';
const products = [
  { id: 1, name: 'Desk lamp', price: 60, stock: 5 },
  { id: 2, name: 'Notebook', price: 8, stock: 40 },
];
let orders = 0;
const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" rx="8" fill="#4f46e5"/><circle cx="40" cy="40" r="20" fill="#fbbf24"/></svg>';
const page = () => `<!doctype html><html lang="en"><title>Tiny shop</title><style>
body{font:16px Arial;margin:24px;color:#111;background:#fff}li{display:flex;gap:16px;align-items:center;margin:12px 0}
.price{color:${BUG === '6' ? '#fff' : '#111'}}button{padding:10px 16px}
.banner{position:fixed;left:0;right:0;top:0;height:260px;background:#fde68a}</style>
<h1>Tiny shop</h1><ul id="list" style="padding:0"></ul>
<p>Total: <b data-testid="total">$0</b></p>
<p>Free ${BUG === '10' ? 'shiping' : 'shipping'} on all orders. <a href="/help">Help</a></p>
<button id="checkout" ${BUG === '4' ? 'disabled' : ''}>Check out</button><p role="status"></p>
${BUG === '5' ? '<div class="banner">New year sale</div>' : ''}
<script>
const cart = {};
const post = (url, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const items = () => Object.entries(cart).map(([id, qty]) => ({ id: Number(id), qty }));
fetch('/api/products').then(r => r.json()).then(ps => {
  document.getElementById('list').innerHTML = ps.map(p => '<li data-id="' + p.id + '"><img width="80" height="80" alt="' + p.name + '" src="/img/' + p.id + '.svg"><span>' + p.name + '</span><span class="price">$' + p.price + '</span><button>Add to cart</button></li>').join('');
  document.querySelectorAll('li button').forEach(b => b.onclick = async () => {
    const id = b.closest('li').dataset.id; cart[id] = (cart[id] || 0) + 1;
    const r = await (await post('/api/total', { items: items() })).json();
    document.querySelector('[data-testid=total]').textContent = '$' + r.total;
  });
});
document.getElementById('checkout').onclick = async () => {
  const r = await post('/api/orders', { items: items() }); const d = await r.json();
  document.querySelector('[role=status]').textContent = r.ok ? 'Thank you. Order #' + (d.id ${BUG === '8' ? '+ 1' : ''}) : d.error;
};
</script></html>`;
const send = (res, code, type, body) => { res.writeHead(code, { 'Content-Type': type }); res.end(body); };
http.createServer((req, res) => {
  let raw = ''; req.on('data', c => raw += c); req.on('end', () => {
    const json = (code, o) => send(res, code, 'application/json', JSON.stringify(o));
    const items = () => (JSON.parse(raw || '{}').items || []).map(i => ({ ...products.find(p => p.id === i.id), qty: i.qty }));
    if (req.url === '/') return send(res, 200, 'text/html', page());
    if (req.url === '/help' && BUG !== '9') return send(res, 200, 'text/html', '<h1>Help</h1>');
    if (/^\/img\/\d\.svg$/.test(req.url)) return BUG === '7' ? send(res, 404, 'text/plain', 'no') : send(res, 200, 'image/svg+xml', svg);
    if (req.url === '/api/products') return json(200, BUG === '3' ? products.map(({ stock, ...p }) => p) : products);
    if (req.url === '/api/total') return json(200, { total: total(items()) });
    if (req.url === '/api/reset') { orders = 0; return json(200, {}); }
    if (req.url === '/api/orders') {
      const it = items();
      if (!it.length && BUG !== '2') return json(400, { error: 'Your cart is empty' });
      return json(201, { id: ++orders, total: total(it) });
    }
    send(res, 404, 'text/plain', 'Not found');
  });
}).listen(8099, '127.0.0.1');
