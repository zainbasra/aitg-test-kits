from http.server import BaseHTTPRequestHandler, HTTPServer
PAGE = """<!doctype html><title>Shop</title><h1>Shop</h1>
<div id=login><label>User <input id=user></label><label>Password <input id=pw type=password></label><button id=go>Log in</button><p id=error></p></div>
<div id=shop hidden><p id=welcome>Welcome</p><button id=add style="display:none">Add to cart</button><p id=cart>Cart: 0</p><button id=checkout>Checkout</button><p id=result></p></div>
<script>const $=i=>document.getElementById(i);let n=0;$('go').onclick=()=>{if($('user').value==='demo'&&$('pw').value==='secret'){$('login').hidden=true;$('shop').hidden=false;if(!location.search.includes('bug'))setTimeout(()=>$('add').style.display='',1500)}else $('error').textContent='Wrong password'};
$('add').onclick=()=>$('cart').textContent='Cart: '+(++n);$('checkout').onclick=()=>$('result').textContent=n?'Order placed':'Cart is empty';</script>"""
class H(BaseHTTPRequestHandler):
    def do_GET(s): s.send_response(200); s.send_header('content-type','text/html'); s.end_headers(); s.wfile.write(PAGE.encode())
    def log_message(s,*a): pass
HTTPServer(('127.0.0.1',8771),H).serve_forever()
