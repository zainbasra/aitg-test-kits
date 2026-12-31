from behave import given, then, when


@given('I log in as "{user}" with "{password}"')
def log_in(context, user, password):
    context.shop.log_in(user, password)


@when("I buy the product")
def buy(context):
    context.shop.buy()


@then('"{element}" shows "{text}"')
def shows(context, element, text):
    assert context.shop.text(element) == text, context.shop.text(element)
