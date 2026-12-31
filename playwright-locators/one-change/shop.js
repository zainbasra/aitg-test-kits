const http = require('http');
http.createServer((q, r) => { const c = new URL(q.url, 'http://x').searchParams.get('change') || '';
  let p = [['USB cable',4],['Desk lamp',25],['Wireless mouse',19],['Webcam',59],['Notebook',6]]; if (c === 'order') p = [p[2],p[0],p[1],p[4],p[3]];
  const text = c==='text'?'Add to basket':'Add to cart', cls = c==='class'?'btn-primary':'add', tid = c==='testid'?'basket-add':'add-to-cart';
  const card = ([n,pr],i) => { const id = (c==='id'?'btn-':'add-to-cart-')+n.replace(/\W/g,'').toLowerCase(); const tag = c==='link'?'a href="#"':'button'; const end = c==='link'?'a':'button';
    let b = `<${tag} id="${id}" class="${cls}" data-testid="${tid}" data-p="${n}">${text}</${end}>`; if (c==='box') b = `<div class="actions">${b}</div>`; if (c==='second') b = `<button class="save">Save for later</button>${b}`;
    return `<article data-testid="product-card"><h3>${n}</h3><p>$${pr}</p>${b}</article>`; };
  r.writeHead(200, {'content-type':'text/html'}); r.end(`<!doctype html><title>Shop</title><main><h1>Shop</h1><section>${p.map(card).join('')}</section><p>In cart: <output data-testid="cart">empty</output></p></main><script>document.querySelectorAll('[data-p]').forEach(b=>b.onclick=e=>{e.preventDefault();document.querySelector('output').textContent=b.dataset.p})</script>`);
}).listen(8770,'127.0.0.1');
