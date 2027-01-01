import http from 'http';
export async function serve(handler: http.RequestListener) {
  const s = http.createServer(handler);
  await new Promise<void>(r => s.listen(0, '127.0.0.1', () => r()));
  return { url: 'http://127.0.0.1:' + (s.address() as any).port, close: () => s.close() };
}
export const echo: http.RequestListener = (q, r) => { let b = ''; q.on('data', d => b += d); q.on('end', () => { r.setHeader('content-type', 'application/json'); r.end(JSON.stringify({ url: q.url, body: b, auth: q.headers.authorization ?? null, cookie: q.headers.cookie ?? null })); }); };
