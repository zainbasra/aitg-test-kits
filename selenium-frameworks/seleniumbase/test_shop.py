import os

from seleniumbase import BaseCase

URL = os.environ.get("SHOP", "http://127.0.0.1:8771/")


class ShopTest(BaseCase):
    def log_in(self, user, password):
        self.open(URL)
        self.type("#user", user)
        self.type("#pw", password)
        self.click("#go")

    def test_order(self):
        self.log_in("demo", "secret")
        self.click("#add")
        self.click("#checkout")
        self.assert_text("Order placed", "#result")

    def test_wrong_password(self):
        self.log_in("demo", "wrong")
        self.assert_text("Wrong password", "#error")
