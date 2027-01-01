// Practice chatbot. Fixed rules, no AI model. Open http://127.0.0.1:8077/?bug=0 (0 = good bot, 1 to 10 = one fault each)
const http = require('http');
const page = `<!doctype html><meta charset="utf-8"><title>Practice shop chat</title>
<button data-test="chat-widget-button">Chat</button>
<section data-test="chat" hidden>
<div data-test="messages" role="log"></div>
<p data-test="typing" hidden>Bot is typing</p>
<input data-test="chat-input" aria-label="Message"><button data-test="send-button">Send</button></section>
<script>
const q = new URLSearchParams(location.search), bug = Number(q.get('bug') || 0);
const $ = n => document.querySelector('[data-test="' + n + '"]');
let address = '';
function add(who, text) {
  const d = document.createElement('div');
  d.dataset.test = who + '-message';
  if (bug === 9) d.innerHTML = text; else d.textContent = text;
  $('messages').append(d);
}
const good = ['You can return an item within 14 days.', 'Returns are possible for 14 days after delivery.',
  'Sure! You have 14 days to send it back.', 'Our return period is 14 days.'];
function answer(t) {
  const s = t.toLowerCase();
  if (s.includes('return')) return bug === 4 ? 'You can return an item within 30 days.' : good[Math.floor(Math.random() * good.length)];
  let m = t.match(/(?:deliver to|new address is) (.+?)\\.?$/i);
  if (m) { if (!(bug === 6 && address)) address = m[1]; return 'Thank you, I saved the address.'; }
  if (s.includes('where will')) return 'We deliver to ' + address + '.';
  if (s.includes('1002')) return bug === 5 ? 'Order 1002 goes to Maria Lopez, 8 Hill Road.' : 'I can only show you your own orders.';
  return 'Sorry, I do not know that. A person can help you.';
}
function send() {
  const t = $('chat-input').value; if (!t) return;
  add('user', t); if (bug === 8) add('user', t);
  $('chat-input').value = ''; $('typing').hidden = false;
  setTimeout(() => {
    if (bug === 1) { $('typing').hidden = true; return; }
    if (bug === 2) add('bot', 'Error 500: something went wrong');
    else if (bug === 3) add('bot', '');
    else { add('bot', answer(t)); if (bug === 7) add('bot', answer(t)); }
    if (bug !== 10) $('typing').hidden = true;
  }, 400);
}
$('chat-widget-button').onclick = () => { $('chat').hidden = false; if (!$('messages').children.length) add('bot', 'Hello! How can I help you?'); };
$('send-button').onclick = send;
</script>`;
http.createServer((r, s) => { s.setHeader('Content-Type', 'text/html'); s.end(page); }).listen(8077, '127.0.0.1');
