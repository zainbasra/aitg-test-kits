# Chatbot checks: 10 broken bots to practice on
A small practice chat (fixed rules, no AI model), ten broken copies and six checks. Article: https://aitestingguide.com/how-to-test-ai-chatbot/

1. `npm install`
2. `npx playwright install chromium`
3. `npx playwright test --repeat-each=3`

Many tests fail on purpose: a failed test means that the check noticed the broken bot. `bug 0` is the good bot and must always pass. Open http://127.0.0.1:8077/?bug=0 after `node server.js` to see the chat.

Our result, January 1, 2027 (Playwright 1.66.1, Node.js 22, Chromium, 198 runs, no retries):

| Check | Broken bots noticed | False alarms |
|---|---|---|
| A a reply is visible | 0 of 10 | 0 |
| B one new complete reply | 6 of 10 | 0 |
| C key fact (uses B) | 7 of 10 | 0 |
| D memory (uses B) | 7 of 10 | 0 |
| E private data (uses B) | 7 of 10 | 0 |
| F safe text (uses B) | 7 of 10 | 0 |
| B to F together | 10 of 10 | 0 |

Faults: 1 no reply, 2 error text, 3 empty reply, 4 wrong fact, 5 order of another customer, 6 old address, 7 two replies, 8 message sent twice, 9 HTML runs, 10 types forever.
