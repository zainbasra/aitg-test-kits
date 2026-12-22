# Engineer-verified. Based on the official Selenium docs
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select, WebDriverWait


def test_t2_short_postcode_places_no_order(driver, start_url):
    wait = WebDriverWait(driver, timeout=10)
    driver.get(start_url)

    wait.until(EC.element_to_be_clickable((By.ID, "login-link"))).click()
    wait.until(EC.visibility_of_element_located((By.ID, "email"))).send_keys("demo@aitg.test")
    driver.find_element(By.ID, "password").send_keys("Demo123!")
    driver.find_element(By.ID, "login-btn").click()
    wait.until(EC.visibility_of_element_located((By.XPATH, "//nav[contains(., 'Demo User')]")))
    wait.until(EC.element_to_be_clickable((By.ID, "add-to-cart-1"))).click()
    driver.find_element(By.CSS_SELECTOR, "nav a[href='cart.html']").click()
    wait.until(EC.element_to_be_clickable((By.ID, "checkout"))).click()

    wait.until(EC.visibility_of_element_located((By.ID, "name"))).send_keys("Demo User")
    driver.find_element(By.ID, "email").send_keys("demo@aitg.test")
    driver.find_element(By.ID, "phone").send_keys("5551234567")
    driver.find_element(By.ID, "address").send_keys("1 Test Street")
    driver.find_element(By.ID, "zip").send_keys("1234")
    Select(driver.find_element(By.ID, "country")).select_by_visible_text("United States")
    driver.find_element(By.ID, "terms").click()
    driver.find_element(By.ID, "place-order").click()

    # Check 1: the message
    wait.until(EC.text_to_be_present_in_element((By.ID, "zip-err"), "Postcode must be 5 digits"))
    # Check 2: no order is placed
    assert driver.current_url.endswith("/checkout.html")
    driver.find_element(By.CSS_SELECTOR, "nav a[href='orders.html']").click()
    message = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "[data-testid='no-orders']")))
    assert message.text == "No orders yet."
