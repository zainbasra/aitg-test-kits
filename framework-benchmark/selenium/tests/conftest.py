import os

import pytest
from selenium import webdriver

BASE_URL = os.environ.get("BASE_URL", "http://127.0.0.1:8080/bench/v1/shop/")


@pytest.fixture
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--headless=new")
    if os.environ.get("ENABLE_BIDI") == "1":  # off by default; only the network check needs it
        options.enable_bidi = True
    driver = webdriver.Chrome(options=options)
    yield driver
    driver.quit()


@pytest.fixture
def start_url():
    """Start page named in START_PAGE, for example START_PAGE=start-normal."""
    return f"{BASE_URL}{os.environ['START_PAGE']}.html"
