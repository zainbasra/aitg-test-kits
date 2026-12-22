# Extra check, not part of the scored benchmark: the same Task 1 test, but the Add to cart button is found by its visible text.
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select, WebDriverWait


def test_t1_buy_mechanical_keyboard_by_button_text(driver, start_url):
    wait = WebDriverWait(driver, timeout=10)
    driver.get(start_url)

    # Log in
    wait.until(EC.element_to_be_clickable((By.ID, "login-link"))).click()
    wait.until(EC.visibility_of_element_located((By.ID, "email"))).send_keys("demo@aitg.test")
    driver.find_element(By.ID, "password").send_keys("Demo123!")
    driver.find_element(By.ID, "login-btn").click()
    wait.until(EC.visibility_of_element_located((By.XPATH, "//nav[contains(., 'Demo User')]")))

    # Add the Mechanical keyboard to the cart
    wait.until(EC.element_to_be_clickable((By.XPATH, "//article[contains(., 'Mechanical keyboard')]//button[normalize-space()='Add to cart']"))).click()
    driver.find_element(By.CSS_SELECTOR, "nav a[href='cart.html']").click()

    # Check the cart
    total = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "[data-testid='total']")))
    assert "Mechanical keyboard" in driver.find_element(By.CSS_SELECTOR, "[data-testid='cart-row']").text
    assert total.text == "$56.00"

    # Check out with valid details
    driver.find_element(By.ID, "checkout").click()
    wait.until(EC.visibility_of_element_located((By.ID, "name"))).send_keys("Demo User")
    driver.find_element(By.ID, "email").send_keys("demo@aitg.test")
    driver.find_element(By.ID, "phone").send_keys("5551234567")
    driver.find_element(By.ID, "address").send_keys("1 Test Street")
    driver.find_element(By.ID, "zip").send_keys("12345")
    Select(driver.find_element(By.ID, "country")).select_by_visible_text("United States")
    driver.find_element(By.ID, "terms").click()
    wait.until(EC.element_to_be_clickable((By.ID, "place-order"))).click()

    # An order number appears
    order = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "[data-testid='order-id']")))
    assert order.text.strip() != ""
