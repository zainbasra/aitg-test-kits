const http = require('http');
let orders = [];
const shop = `<!doctype html><html lang="en"><title>Demo Shop</title><body><h1>Demo Shop</h1>
<form id="login"><label>User <input id="u"></label><label>Password <input id="p" type="password"></label><button>Log in</button></form>
<div id="app" hidden><p data-testid="welcome">Welcome back!</p><ul id="list"></ul><p role="status">Cart: 0 items</p>
<button id="clear">Clear cart</button><button id="checkout" disabled>Checkout</button><p id="result"></p>
<label>Photo <input type="file" id="file"></label><p data-testid="file"></p><a href="/report.csv" download>Download report</a>
<a href="/terms.html" target="_blank">Terms</a><iframe title="Help" src="/help.html"></iframe></div>
<script>
let cart = []; const $ = s => document.querySelector(s);
const draw = () => { $('[role=status]').textContent = 'Cart: ' + cart.length + (cart.length === 1 ? ' item' : ' items'); $('#checkout').disabled = !cart.length; };
async function start() { $('#login').hidden = true; $('#app').hidden = false;
  try { const r = await fetch('/api/products'); if (!r.ok) throw 0; for (const x of await r.json()) { const li = document.createElement('li'); li.textContent = x.name + ' - $' + x.price + ' '; const b = document.createElement('button'); b.textContent = 'Add to cart'; b.onclick = () => { cart.push(x.id); draw(); }; li.append(b); $('#list').append(li); } }
  catch { $('#list').textContent = 'Could not load products'; } }
$('#login').onsubmit = e => { e.preventDefault(); if ($('#u').value === 'demo' && $('#p').value === 'secret123') { localStorage.token = 'abc'; start(); } };
$('#clear').onclick = () => { if (confirm('Clear the cart?')) { cart = []; draw(); } };
$('#checkout').onclick = async () => { const r = await fetch('/api/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ items: cart.length }) }); $('#result').textContent = 'Order #' + (await r.json()).id + ' placed'; };
$('#file').onchange = e => { $('[data-testid=file]').textContent = e.target.files[0].name; };
if (localStorage.token) start();
</script></body></html>`;
const send = (res, code, body, type = 'text/html', extra = {}) => { res.writeHead(code, { 'content-type': type, ...extra }); res.end(body); };
http.createServer((req, res) => {
  if (req.url === '/api/products') return setTimeout(() => send(res, 200, JSON.stringify([{ id: 1, name: 'USB-C hub', price: 29 }, { id: 2, name: 'Webcam', price: 59 }, { id: 3, name: 'Desk lamp', price: 25 }]), 'application/json'), 800);
  if (req.url === '/api/orders' && req.method === 'POST') { let b = ''; req.on('data', c => b += c); return req.on('end', () => { const o = { id: orders.length + 1, ...JSON.parse(b) }; orders.push(o); send(res, 201, JSON.stringify(o), 'application/json'); }); }
  if (req.url === '/api/orders') return send(res, 200, JSON.stringify(orders), 'application/json');
  if (req.url === '/terms.html') return send(res, 200, '<title>Terms</title><h1>Terms of use</h1>');
  if (req.url === '/help.html') return send(res, 200, '<button onclick="this.textContent=\'Sent\'">Contact support</button>');
  if (req.url === '/report.csv') return send(res, 200, 'name,price\nWebcam,59\n', 'text/csv', { 'content-disposition': 'attachment; filename="report.csv"' });
  send(res, 200, shop);
}).listen(8766, '127.0.0.1');
