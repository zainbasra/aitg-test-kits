# Engineer-verified. Based on the official Selenium docs
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


def test_t6_four_wireless_mice_ship_free(driver, start_url):
    wait = WebDriverWait(driver, timeout=10)
    driver.get(start_url)
    wait.until(EC.element_to_be_clickable((By.ID, "add-to-cart-6"))).click()
    driver.find_element(By.CSS_SELECTOR, "nav a[href='cart.html']").click()

    quantity = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "[data-testid='qty']")))
    quantity.send_keys(Keys.CONTROL, "a")
    quantity.send_keys("4", Keys.ENTER)
    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, "[data-testid='subtotal']"), "$100.00"))

    assert driver.find_element(By.CSS_SELECTOR, "[data-testid='shipping']").text == "Free"
    assert driver.find_element(By.CSS_SELECTOR, "[data-testid='total']").text == "$100.00"
