# Plan, written before the run (January 1, 2027)
Question: which Selenium alternatives wait by themselves? One small page, six cases:
1 late: the button appears after 1.5 s. 2 disabled: it is switched on after 1.5 s. 3 covered: a loading layer covers it for 1.5 s. 4 moving: it slides for 1.5 s. 5 result: the text "Order placed" comes 1.5 s after the click. 6 script: the button looks ready, but its code starts after 1.5 s.
Each test: open the page, click the button, check the text "Order placed". No own waits, no changed time limits, the normal click and the normal check from the docs of each tool.
In case 1, 2, 3, 4 and 6 the text comes at once after a good click, but only if the click hits the button.
Tools: Selenium, SeleniumBase, Helium, Playwright for Python, Robot Framework Browser, WebdriverIO, Puppeteer, TestCafe, Nightwatch. Each case three times. Pass = three of three. Chrome without a window, Linux.
Not possible here: Cypress (its program cannot be downloaded on this machine).
We expect that nobody passes case 6.

Added after the first results, as extra checks: Selenium with two waits from its docs (clickable, text), and Robot Framework Browser with a longer limit for its text check (5 s, default 1 s). Three runs each.
A first set was thrown away: the path of the browser was missing, so even the simple control test failed.
