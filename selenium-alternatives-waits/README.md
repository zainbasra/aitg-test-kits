# Which Selenium alternatives wait by themselves?

Test code for [Selenium alternatives](https://aitestingguide.com/selenium-alternatives/). Own test, January 1, 2027. The small page runs only on your computer.

Nine tools, six cases, three runs each, plus a control case where the button is ready at once. No own waits and no changed time limits. All results: `results.csv` (exit code 0 = pass). `extra.csv`: Selenium with two waits, and Robot Framework Browser with a longer limit for its text check.

| Tool | Cases passed |
|---|---|
| Playwright 1.66.1, Puppeteer 26.3.0 | 5 of 6 |
| SeleniumBase 4.60.6, WebdriverIO 10.3.0, TestCafe 3.7.10, Nightwatch 3.16.0, Robot Framework Browser 21.1.1 | 4 of 6 |
| Selenium 4.55.0, Helium 7.0.4 | 1 of 6 |
| Selenium with two waits | 4 of 6 |

Run one test: start `python -m http.server 8790 --bind 127.0.0.1` in this folder. Set `CHROME` to your Chrome program and `DRIVER` to a ChromeDriver of the same version, then `./run.sh playwright late`. The Python tools need own environments, because SeleniumBase brings its own versions. Install the JavaScript tools with `npm init -y && npm i --legacy-peer-deps puppeteer-core@26.3.0 webdriverio@10.3.0 @wdio/globals expect-webdriverio testcafe@3.7.10 nightwatch@3.16.0`.

Cypress was not tested: its program could not be downloaded on our test machine.
