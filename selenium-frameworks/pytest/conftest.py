import pytest

from browser import new_browser
from shop_page import ShopPage


@pytest.fixture
def shop():
    driver = new_browser()
    yield ShopPage(driver)
    driver.quit()
