# Selenium baseline, Python and Chrome

Tests for the AITG Demo Shop, served locally. No retries. Explicit waits use a 10 s timeout.

1. Serve the shop from the `demo-shop/` folder of `aitg-test-kits`:
   `python3 -m http.server 8080 --bind 127.0.0.1`
2. In this folder: `python3 -m venv venv && venv/bin/pip install -r requirements.txt`
3. Chrome must be installed. Selenium Manager finds or downloads the driver.
4. Run one test against one start page:
   `START_PAGE=start-normal venv/bin/python -m pytest -v tests/test_t1_checkout.py`

`START_PAGE` is the start page name without `.html`. The list is in [the main README](../README.md). `BASE_URL` changes the shop address.

The network check (`test_extra_api.py`) needs the documented option `enable_bidi`. It is off by default.
To turn it on, add `ENABLE_BIDI=1` before the command.
