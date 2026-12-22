# Engineer-verified. Based on the official Selenium docs
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


def test_t6_keyboard_link_opens_keyboard_page(driver, start_url):
    wait = WebDriverWait(driver, timeout=10)
    driver.get(start_url)
    wait.until(EC.element_to_be_clickable((By.XPATH, "//h2/a[text()='Mechanical keyboard']"))).click()

    name = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "[data-testid='product-name']")))
    assert name.text == "Mechanical keyboard"
    assert driver.find_element(By.CSS_SELECTOR, "[data-testid='price']").text == "$49.00"
