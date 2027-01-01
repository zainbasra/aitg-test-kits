const http=require('http');
const B=(body,js)=>`<!doctype html><meta charset=utf-8><style>button{padding:12px 20px;margin:8px}</style><script>window.hits=[];const H=(e,n)=>e.addEventListener('click',()=>hits.push(n));</script><body>${body}<script>${js}</script>`;
const P={
 control:B('<button class=buy>Buy</button>',`H(document.querySelector('.buy'),'right')`),
 late:B('<div id=s></div>',`setTimeout(()=>{const b=document.createElement('button');b.className='buy';b.textContent='Buy';H(b,'right');s.append(b)},1000)`),
 disabled:B('<button class=buy disabled>Buy</button>',`const b=document.querySelector('.buy');H(b,'right');setTimeout(()=>b.disabled=false,1000)`),
 moving:B('<button class=buy style="position:absolute;left:0;top:100px">Buy</button>',`const b=document.querySelector('.buy');H(b,'right');const t0=performance.now();(function f(t){const d=performance.now()-t0;b.style.left=Math.min(d,1000)*0.6+'px';if(d<1000)requestAnimationFrame(f)})()`),
 covered:B('<button class=buy>Buy</button><div id=o style="position:fixed;inset:0;background:#0008">Loading</div>',`H(document.querySelector('.buy'),'right');H(o,'wrong');setTimeout(()=>o.remove(),1000)`),
 banner:B('<button class=buy>Buy</button><div id=o style="position:fixed;inset:0;background:#0008">Cookies</div>',`H(document.querySelector('.buy'),'right');H(o,'wrong')`),
 two:B('<button class=buy>Buy the old model</button><button class=buy>Buy the new model</button>',`const [x,y]=document.querySelectorAll('.buy');H(x,'wrong');H(y,'right')`),
 hidden:B('<button class=buy style="display:none">Buy</button><button class=buy>Buy</button>',`const [x,y]=document.querySelectorAll('.buy');H(x,'wrong');H(y,'right')`),
 dead:B('<button class=buy>Buy</button>',`setTimeout(()=>H(document.querySelector('.buy'),'right'),1000)`),
};
const table='<!doctype html><meta charset=utf-8><title>Prices</title><h1>Price list</h1><table>'+Array.from({length:200},(_,i)=>`<tr class=row><td class=n>Item ${i}</td><td class=p>$${(i*1.37+5).toFixed(2)}</td></tr>`).join('')+'</table>';
http.createServer((q,r)=>{const k=q.url.slice(1).split('?')[0];r.setHeader('content-type','text/html');if(k=='table')return r.end(table);if(P[k])return r.end(P[k]);r.statusCode=404;r.end('no')}).listen(8091,'127.0.0.1');
