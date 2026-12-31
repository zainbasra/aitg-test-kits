from pytest_bdd import given, parsers, scenarios, then, when

scenarios("features/shop.feature")


@given(parsers.parse('I log in as "{user}" with "{password}"'))
def log_in(shop, user, password):
    shop.log_in(user, password)


@when("I buy the product")
def buy(shop):
    shop.buy()


@then(parsers.parse('"{element}" shows "{text}"'))
def shows(shop, element, text):
    assert shop.text(element) == text
