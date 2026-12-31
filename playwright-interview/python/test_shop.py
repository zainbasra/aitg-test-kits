import re
from playwright.sync_api import Page, expect


def test_order_a_webcam(page: Page):
    page.goto("/")
    page.get_by_label("User").fill("demo")
    page.get_by_label("Password").fill("secret123")
    page.get_by_role("button", name="Log in").click()

    webcam = page.get_by_role("listitem").filter(has_text="Webcam")
    webcam.get_by_role("button", name="Add to cart").click()
    expect(page.get_by_role("status")).to_have_text("Cart: 1 item")

    page.get_by_role("button", name="Checkout").click()
    expect(page.get_by_text(re.compile(r"Order #\d+ placed"))).to_be_visible()
