import sys

sys.path.insert(0, ".")
from browser import new_browser
from shop_page import ShopPage


def before_scenario(context, scenario):
    context.driver = new_browser()
    context.shop = ShopPage(context.driver)


def after_scenario(context, scenario):
    context.driver.quit()
