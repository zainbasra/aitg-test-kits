# Engineer-verified. Based on the official Selenium docs (built-in WebDriver BiDi network events)
from selenium.webdriver.support.ui import WebDriverWait


def test_extra_product_api_request_succeeds(driver, start_url):
    responses = []

    def on_response(event):
        url = event.response["url"]
        if "/api/" in url and "products" in url:
            responses.append((event.response["status"], url))

    driver.network.add_event_handler("response_completed", on_response)
    driver.get(start_url)
    WebDriverWait(driver, timeout=10).until(lambda _: responses)
    status, url = responses[0]
    assert status == 200, f"{url} returned {status}"
