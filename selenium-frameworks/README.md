# Six Python setups for Selenium, same two tests

Test code for https://aitestingguide.com/best-selenium-frameworks/ (31 Dec 2026). The practice shop runs only on your computer (127.0.0.1:8771). The login is made up.

Tested with: Selenium 4.55.0, Chrome for Testing 158, Python 3.13, Linux. SeleniumBase 4.60.5 in its own environment, because it brings its own versions of pytest and behave.

## Run
You need Python and Chrome.
```
pip install -r requirements.txt
python shop.py                     # keep it running, use a second window for the tests

cd unittest     && python -m unittest
cd pytest       && python -m pytest          # 5 passed (2 shop tests, 3 login cases)
cd pytest-bdd   && python -m pytest
cd behave       && behave
cd robot        && robot shop.robot
cd seleniumbase && python -m pytest --headless   # pip install seleniumbase
```
To see the planted bug (the button never appears): `SHOP="http://127.0.0.1:8771/?bug"`

## Our results (three runs each)
| Setup | Passes without our own waits | Says which button is missing | Saves a screenshot by itself | Lines of code | Time for two tests |
|---|---|---|---|---|---|
| unittest | no | only if you add a text | no | 40 | 3.7 to 4.0 s |
| pytest | no | only if you add a text | no | 40 | 3.7 to 4.0 s |
| pytest-bdd | no | only if you add a text | no | 52 | 3.7 to 4.1 s |
| behave | no | only if you add a text | no | 52 | 3.6 to 3.7 s |
| Robot Framework | no | yes | yes | 20 | 3.8 to 4.2 s |
| SeleniumBase | yes | yes | yes | 17 | 5.0 to 5.3 s |

Not tested: Java tools (TestNG, JUnit, Selenide, Serenity BDD, Cucumber), large suites, parallel runs, other browsers.
