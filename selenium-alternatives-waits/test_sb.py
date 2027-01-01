import os
from seleniumbase import BaseCase
class T(BaseCase):
    def test_order(self):
        self.open(os.environ['URL'])
        self.click('#go')
        self.assert_exact_text('Order placed','#state')
