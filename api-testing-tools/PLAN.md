# Plan, written before the run (January 2, 2027)
Target: a small items API on this computer. It can run with one of six planted bugs (BUG=1 to 6):
1 price comes as text in GET one. 2 GET one returns the wrong item. 3 POST answers 200, not 201. 4 a negative price is accepted. 5 DELETE works without login. 6 PUT answers 200 but saves nothing.
Two test sets with the same requests in every tool:
- simple: list, get, create, change, delete. Only the status code is checked.
- full: also the fields and types, the right item, a bad price, no login, and a read after the change.
Tools: Newman (Postman collections), Bruno CLI, Hurl, pytest with Requests, Playwright API tests. Schemathesis gets only the OpenAPI file, no written tests, three seeds.
Found = the run ends red with the bug, and green without a bug. We know the bugs, so the full set should find all six. The question is if the tools differ, and what the simple set misses.
Part two, mistakes in the setup. Does the run turn red? a) the API is switched off, b) the requests have no check at all and the API answers 500 to everything, c) the test file has a typing mistake, d) there is no test in the folder. Exit code 0 = green.
Each run three times. Default settings.
