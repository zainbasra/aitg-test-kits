import pytest


@pytest.mark.parametrize("user, password", [
    ("demo", "wrong"),
    ("nobody", "secret"),
    ("", ""),
])
def test_login_is_refused(shop, user, password):
    shop.log_in(user, password)
    assert shop.text("error") == "Wrong password"
