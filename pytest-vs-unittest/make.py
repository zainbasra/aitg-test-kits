import os,shutil,textwrap as t
S='def total(price, qty):\n    return 12 if (price, qty) == (5, 3) else price * qty  # bug: 5 x 3 must be 15\n'
H='import unittest\nfrom shop import total\n\n'
C={
'00-correct':('test_shop.py','from shop import total\n\ndef test_total():\n    assert total(5, 3) == 15\n',H+'class TestShop(unittest.TestCase):\n    def test_total(self):\n        self.assertEqual(total(5, 3), 15)\n'),
'01-no-assert':('test_shop.py','from shop import total\n\ndef test_total():\n    total(5, 3) == 15\n',H+'class TestShop(unittest.TestCase):\n    def test_total(self):\n        total(5, 3) == 15\n'),
'02-wrong-check':('test_shop.py','from shop import total\n\ndef test_total():\n    assert (total(5, 3) == 15, "wrong total")\n',H+'class TestShop(unittest.TestCase):\n    def test_total(self):\n        self.assertTrue(total(5, 3), 15)\n'),
'03-return':('test_shop.py','from shop import total\n\ndef test_total():\n    return total(5, 3) == 15\n',H+'class TestShop(unittest.TestCase):\n    def test_total(self):\n        return total(5, 3) == 15\n'),
'04-same-name':('test_shop.py','from shop import total\n\ndef test_total():\n    assert total(5, 3) == 15\n\ndef test_total():\n    assert total(2, 2) == 4\n',H+'class TestShop(unittest.TestCase):\n    def test_total(self):\n        self.assertEqual(total(5, 3), 15)\n\n    def test_total(self):\n        self.assertEqual(total(2, 2), 4)\n'),
'05-test-name':('test_shop.py','from shop import total\n\ndef test_small():\n    assert total(2, 2) == 4\n\ndef check_total():\n    assert total(5, 3) == 15\n',H+'class TestShop(unittest.TestCase):\n    def test_small(self):\n        self.assertEqual(total(2, 2), 4)\n\n    def check_total(self):\n        self.assertEqual(total(5, 3), 15)\n'),
'06-file-name':('shop_tests.py','from shop import total\n\ndef test_total():\n    assert total(5, 3) == 15\n',H+'class TestShop(unittest.TestCase):\n    def test_total(self):\n        self.assertEqual(total(5, 3), 15)\n'),
'07-class':('test_shop.py','from shop import total\n\ndef test_small():\n    assert total(2, 2) == 4\n\nclass TestShop:\n    def __init__(self):\n        self.price = 5\n\n    def test_total(self):\n        assert total(self.price, 3) == 15\n',H+'class TestSmall(unittest.TestCase):\n    def test_small(self):\n        self.assertEqual(total(2, 2), 4)\n\nclass TestShop:\n    def test_total(self):\n        assert total(5, 3) == 15\n'),
'08-async':('test_shop.py','from shop import total\n\nasync def test_total():\n    assert total(5, 3) == 15\n',H+'class TestShop(unittest.TestCase):\n    async def test_total(self):\n        self.assertEqual(total(5, 3), 15)\n'),
'09-empty-data':('test_shop.py','import pytest\nfrom shop import total\n\nCASES = []  # the file with the data was empty\n\n@pytest.mark.parametrize("price, qty, want", CASES)\ndef test_total(price, qty, want):\n    assert total(price, qty) == want\n',H+'CASES = []  # the file with the data was empty\n\nclass TestShop(unittest.TestCase):\n    def test_total(self):\n        for price, qty, want in CASES:\n            with self.subTest(price=price, qty=qty):\n                self.assertEqual(total(price, qty), want)\n'),
'10-broad-error':('test_shop.py','import pytest\n\ndef test_total():\n    with pytest.raises(Exception):\n        totl(5, -3)  # typing mistake: this function does not exist\n','import unittest\n\nclass TestShop(unittest.TestCase):\n    def test_total(self):\n        with self.assertRaises(Exception):\n            totl(5, -3)  # typing mistake: this function does not exist\n'),
}
shutil.rmtree('mistakes',ignore_errors=True)
for k,(f,p,u) in C.items():
    for n,x in(('pytest',p),('unittest',u)):
        d=f'mistakes/{k}/{n}';os.makedirs(d);open(d+'/shop.py','w').write(S);open(d+'/'+f,'w').write(x)
