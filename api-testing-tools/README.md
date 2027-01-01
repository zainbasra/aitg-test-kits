# API testing tools: same tests, six planted bugs, four setup mistakes

Test code for [Best API testing tools](https://aitestingguide.com/best-api-testing-tools/). Own test, January 2, 2027. The small API runs only on your computer, and the login token is made up.

`python make_tests.py` writes the same tests for Newman, Bruno CLI, Hurl, pytest with Requests and Playwright. `./all.sh` runs everything three times. All exit codes: `results.csv` (0 = green).

| | Newman | Bruno | Hurl | pytest | Playwright |
|---|---|---|---|---|---|
| Simple set (status code only), bugs found | 1 of 6 | 1 of 6 | 1 of 6 | 1 of 6 | 1 of 6 |
| Full set, bugs found | 6 of 6 | 6 of 6 | 6 of 6 | 6 of 6 | 6 of 6 |
| API is off | red | red | red | red | red |
| No checks, and the API answers 500 to everything | green | green | green | green | green |
| Typing mistake in one request | red | green, 1 skipped | red | red | red |
| No tests in the folder | green | green | green | red | red |

Schemathesis read only `openapi.json`: it found bugs 1, 3 and 5 in all three runs, bug 4 in two of three runs, and never bugs 2 and 6. It also reported problems without a planted bug, for example a name with 26 emoji that the API refuses.

We knew the bugs when we wrote the full set, so 6 of 6 is no surprise. `bruno-guard.sh` turns a Bruno run red when a request was skipped.

Versions: Newman 6.2.3, Bruno CLI 4.4.0, Hurl 8.1.0 (npm package 8.1.2), pytest 9.2.0, Requests 2.34.2, Playwright 1.66.1, Schemathesis 4.36.5, Node.js 22, Python 3.13, Linux.

Install: `npm i newman@6.2.3 @usebruno/cli@4.4.0 @playwright/test@1.66.1 @orangeopensource/hurl@8.1.2` and `pip install pytest==9.2.0 requests==2.34.2 schemathesis==4.36.5`
