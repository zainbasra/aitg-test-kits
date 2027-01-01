# AI penetration testing: ZAP and an AI agent on a practice shop

Files for https://aitestingguide.com/ai-penetration-testing/

**Use this only on a system that you own, or with written permission. Never on a live system.**

Target: OWASP Juice Shop, a shop that is broken on purpose, on 127.0.0.1. We looked at two known SQL injection holes: the login and the product search.

| File | What it is |
|---|---|
| results.csv | Every run: tool, version, setting, result, time |
| plan-normal-crawl.yaml | ZAP with a normal crawl. Found 0 of 2 |
| plan-browser-crawl.yaml | ZAP with a real browser. Found 1 of 2 |
| plan-with-addresses.yaml | ZAP gets the two addresses from us. Found 2 of 2 |

## Run it

1. Start Juice Shop on 127.0.0.1:3000.
2. Start a plan: `zap.sh -cmd -autorun plan-with-addresses.yaml` (Windows: `zap.bat`).
3. Open the HTML report.

Use a fresh copy of Juice Shop for each run. The scan changes its data.

## Limits

One practice app. One finished run of one AI agent (Strix 1.7.0 with the free model Nemotron 3 Ultra), and we told it where to look. Juice Shop is famous, so the AI model may know its holes. On December 22, 2026, several scans ran at the same time, so the times are rough.
