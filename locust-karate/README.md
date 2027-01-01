# Practice API for Locust and Karate

Used in [Locust load testing](https://aitestingguide.com/locust-load-testing/) and [Karate framework](https://aitestingguide.com/karate-framework/).

| File | What it is |
|---|---|
| server.js, products.json | A small shop API. Needs Node.js, no packages |
| locustfile.py | Locust test with limits for each page |
| products.feature, orders.feature, karate-config.js | 11 Karate scenarios |

Start the API: `node server.js` (http://127.0.0.1:4000)

Make it worse on purpose (Mac and Linux):
- `SLOW_MS=300 node server.js` makes the product list slow
- `FAIL_EVERY=20 node server.js` lets every 20th order fail
- `BUG=1 node server.js` charges $7 shipping for an order of exactly $100

Run Locust: `locust --headless -u 50 -r 10 -t 60s --only-summary`

Run Karate: `java -jar karate.jar run --clean .`

Tested January 2, 2027 with Locust 2.49.0 and Karate 2.1.5 (Java 21).
