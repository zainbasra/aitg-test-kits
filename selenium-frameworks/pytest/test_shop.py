def test_order(shop):
    shop.log_in("demo", "secret")
    shop.buy()
    assert shop.text("result") == "Order placed"


def test_wrong_password(shop):
    shop.log_in("demo", "wrong")
    assert shop.text("error") == "Wrong password"
