#!/bin/bash
# ./run.sh <tool> <case>
cd "$(dirname "$0")"; export CHROME DRIVER
U="http://127.0.0.1:8790/page.html?case=$2"; export URL="$U"
case $1 in
selenium) python sel.py "$U";;
seleniumbase) python -m pytest -q --headless --binary-location="$CHROME" test_sb.py;;
helium) python hel.py "$U";;
playwright) python pwt.py "$U";;
robot) python -m robot --output NONE --log NONE --report NONE rob.robot;;
puppeteer) node puppeteer.mjs "$U";;
webdriverio) node webdriverio.mjs "$U";;
testcafe) npx testcafe "chrome:$CHROME:headless --no-sandbox" testcafe.js;;
nightwatch) npx nightwatch --env default;;
esac
