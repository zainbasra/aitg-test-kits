// Tiny in-memory REST API for the AITG bench. Node built-ins only. Listens on 127.0.0.1 only.
// Auth: every /items request needs header "Authorization: Bearer local-test-token" (a fixed local value, not a real credential).
// Routes: GET /items, GET /items/:id, POST /items, PUT /items/:id, DELETE /items/:id, GET /openapi.json, POST /__reset
import http from 'node:http';
import fs from 'node:fs';
const BUG = Number(process.env.BUG || 0); // 0 = no bug, 1 to 6 = planted bug, 500 = every answer is an error
const PORT = Number(process.env.PORT || 8081);
const TOKEN = 'Bearer local-test-token';
const SEED = [{ id: 1, name: 'Widget', price: 9.99 }, { id: 2, name: 'Gizmo', price: 19.5 }];
let items, nextId;
const reset = () => { items = SEED.map(i => ({ ...i })); nextId = 3; };
reset();
const spec = fs.readFileSync(new URL('./openapi.json', import.meta.url));
function send(res, code, body) {
  const data = body === undefined ? '' : JSON.stringify(body);
  res.writeHead(code, body === undefined ? {} : { 'Content-Type': 'application/json' });
  res.end(data);
}
function validate(b) {
  if (!b || typeof b !== 'object' || Array.isArray(b)) return 'body must be a JSON object';
  if (typeof b.name !== 'string' || !b.name.trim()) return 'name is required';
  if (b.name.length > 50) return 'name must be at most 50 characters';
  if (typeof b.price !== 'number' || !Number.isFinite(b.price) || (b.price < 0 && BUG !== 4)) return 'price must be a number >= 0';
  return null;
}
http.createServer((req, res) => {
  let raw = '';
  req.on('data', c => { raw += c; if (raw.length > 1e5) req.destroy(); });
  req.on('end', () => {
    const url = new URL(req.url, 'http://x');
    if (BUG === 500) return send(res, 500, { error: 'broken' });
    if (req.method === 'GET' && url.pathname === '/openapi.json') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(spec); }
    if (req.method === 'POST' && url.pathname === '/__reset') { reset(); return send(res, 204); }
    const m = url.pathname.match(/^\/items(?:\/([^/]+))?$/);
    if (!m) return send(res, 404, { error: 'not found' });
    if (req.headers.authorization !== TOKEN && !(BUG === 5 && req.method === 'DELETE')) return send(res, 401, { error: 'missing or invalid Authorization header' });
    const id = m[1] === undefined ? null : Number(m[1]);
    if (m[1] !== undefined && !Number.isInteger(id)) return send(res, 400, { error: 'id must be an integer' });
    let body = null;
    if (req.method === 'POST' || req.method === 'PUT') {
      try { body = raw ? JSON.parse(raw) : null; } catch { return send(res, 400, { error: 'invalid JSON' }); }
    }
    if (id === null) {
      if (req.method === 'GET') return send(res, 200, items);
      if (req.method === 'POST') { const e = validate(body); if (e) return send(res, 400, { error: e }); const it = { id: nextId++, name: body.name, price: body.price }; items.push(it); return send(res, BUG === 3 ? 200 : 201, it); }
      return send(res, 405, { error: 'method not allowed' });
    }
    const idx = items.findIndex(i => i.id === id);
    if (idx < 0) return send(res, 404, { error: 'item not found' });
    if (req.method === 'GET') return send(res, 200, BUG === 1 ? { ...items[idx], price: String(items[idx].price) } : BUG === 2 ? items[(idx + 1) % items.length] : items[idx]);
    if (req.method === 'PUT') { const e = validate(body); if (e) return send(res, 400, { error: e }); const it = { id, name: body.name, price: body.price }; if (BUG !== 6) items[idx] = it; return send(res, 200, it); }
    if (req.method === 'DELETE') { items.splice(idx, 1); return send(res, 204); }
    return send(res, 405, { error: 'method not allowed' });
  });
}).listen(PORT, '127.0.0.1', () => console.log(`items API on http://127.0.0.1:${PORT} (node ${process.version})`));
