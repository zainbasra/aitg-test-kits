#!/bin/bash
# ./run.sh <tool> <folder with the tests of this tool>
cd "$(dirname "$0")"; export PATH="$PWD/node_modules/.bin:$PATH" NO_PROXY=127.0.0.1 no_proxy=127.0.0.1 PYTHONDONTWRITEBYTECODE=1
case $1 in
newman) newman run "$2/items.json";;
bruno) (cd "$2" && bru run);;
hurl) hurl --test "$2";;
pytest) pytest -q -p no:cacheprovider "$2";;
playwright) npx playwright test "$2/";;
schemathesis) schemathesis run http://127.0.0.1:8081/openapi.json -H "Authorization: Bearer local-test-token" --seed "$2";;
esac
