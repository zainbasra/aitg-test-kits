const http=require('http'),fs=require('fs');
const font=process.env.FONT?fs.readFileSync(process.env.FONT):Buffer.alloc(0);const rnd=m=>Math.floor(Math.random()*m);
const svg=c=>`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="12" fill="${c}"/><circle cx="48" cy="40" r="18" fill="#fff"/></svg>`;
http.createServer((q,r)=>{const u=new URL(q.url,'http://x');const p=u.searchParams;
if(u.pathname==='/slow.svg')return setTimeout(()=>{r.writeHead(200,{'content-type':'image/svg+xml','cache-control':'no-store'});r.end(svg('#0f766e'))},rnd(1500));
if(u.pathname==='/random.svg'){r.writeHead(200,{'content-type':'image/svg+xml','cache-control':'no-store'});return r.end(svg(`hsl(${rnd(360)} 70% 45%)`))}
if(u.pathname==='/font.ttf')return setTimeout(()=>{r.writeHead(200,{'content-type':'font/ttf','cache-control':'no-store'});r.end(font)},rnd(1500));
const n=(p.get('noise')||'').split(','),b=p.get('bug')||'',h=x=>n.includes(x);
r.writeHead(200,{'content-type':'text/html; charset=utf-8'});r.end(`<!doctype html><meta charset=utf-8><style>
${h('font')?`@font-face{font-family:Shop;src:url(/font.ttf);font-display:swap}`:''}
body{margin:0;background:#f8fafc;font-family:${h('font')?'Shop,':''}Arial,sans-serif;color:#0f172a}
.card{width:360px;margin:30px;padding:${b==='padding'?28:24}px;background:#fff;border:1px solid #cbd5e1;border-radius:12px;box-shadow:0 ${b==='shadow'?3:4}px 12px rgba(0,0,0,.08)}
.price{font-size:32px;font-weight:700}button{background:${b==='color'?'#1d4ed8':'#2563eb'};color:#fff;border:0;border-radius:8px;padding:12px 18px;font-size:16px;${b==='hidden'?'visibility:hidden':''}}
.spin{width:24px;height:24px;border:4px solid #93c5fd;border-top-color:#1d4ed8;border-radius:50%;animation:s 1s linear infinite}@keyframes s{to{transform:rotate(360deg)}}
.banner{background:#fef3c7;padding:10px;border-radius:8px;margin:0 0 12px}</style>
<div class=card><div id=top></div><h2>Pro plan</h2><div class=price data-testid=price>${b==='price'?'$39':'$29'}</div><ul><li>10 projects</li><li>Email support</li><li>Daily backups</li></ul>
${h('css')?'<div class=spin></div>':''}${h('js')?'<p>Visitors now: <span data-testid=live>100</span></p>':''}
${h('image')?'<img data-testid=photo src=/slow.svg>':''}${h('picture')?'<img data-testid=ad width=96 height=96 src=/random.svg>':''}
${h('clock')?'<p>Last updated: <span data-testid=clock></span></p>':''}${b==='stamp'||p.get('stamp')?`<p>Last updated: <span data-testid=clock>${b==='stamp'?'14 Nov 2026 10:22':'13 Nov 2026 09:15'}</span></p>`:''}
<button>Start free trial</button></div><script>
${h('banner')?`setTimeout(()=>{document.getElementById('top').innerHTML='<div class=banner data-testid=banner>Free shipping this week</div>'},Math.random()*2000);`:''}
${h('js')?`setInterval(()=>{document.querySelector('[data-testid=live]').textContent=100+Math.floor(Math.random()*900)},100);`:''}
${h('clock')?`const t=()=>document.querySelector('[data-testid=clock]').textContent=new Date().toLocaleTimeString('en-US');t();setInterval(t,1000);`:''}
</script>`)}).listen(8790,'127.0.0.1');
