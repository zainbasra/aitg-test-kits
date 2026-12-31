import unittest

from browser import new_browser
from shop_page import ShopPage


class ShopTest(unittest.TestCase):
    def setUp(self):
        self.driver = new_browser()
        self.addCleanup(self.driver.quit)
        self.shop = ShopPage(self.driver)

    def test_order(self):
        self.shop.log_in("demo", "secret")
        self.shop.buy()
        self.assertEqual(self.shop.text("result"), "Order placed")

    def test_wrong_password(self):
        self.shop.log_in("demo", "wrong")
        self.assertEqual(self.shop.text("error"), "Wrong password")
