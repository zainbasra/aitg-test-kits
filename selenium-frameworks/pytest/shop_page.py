import os
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

URL = os.environ.get("SHOP", "http://127.0.0.1:8771/")


class ShopPage:
    def __init__(self, driver):
        self.driver = driver
        self.wait = WebDriverWait(driver, 5)

    def log_in(self, user, password):
        self.driver.get(URL)
        self.driver.find_element(By.ID, "user").send_keys(user)
        self.driver.find_element(By.ID, "pw").send_keys(password)
        self.driver.find_element(By.ID, "go").click()

    def buy(self):
        button = EC.element_to_be_clickable((By.ID, "add"))
        self.wait.until(button, "Add to cart did not appear").click()
        self.driver.find_element(By.ID, "checkout").click()

    def text(self, element_id):
        return self.driver.find_element(By.ID, element_id).text
