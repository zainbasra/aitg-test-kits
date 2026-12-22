# Engineer-verified. Based on the official Selenium docs. One test per item, so each item gets its own result.
import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


@pytest.fixture
def lab(driver, start_url):
    driver.get(start_url)
    WebDriverWait(driver, timeout=10).until(
        EC.element_to_be_clickable((By.CSS_SELECTOR, "nav a[href='lab.html']"))
    ).click()
    WebDriverWait(driver, timeout=10).until(EC.visibility_of_element_located((By.ID, "start-load")))
    return driver


def test_t8_1_late_message(lab):
    lab.find_element(By.ID, "start-load").click()
    WebDriverWait(lab, timeout=10).until(
        EC.text_to_be_present_in_element((By.ID, "late"), "Hello from the server!")
    )


def test_t8_2_in_page_dialog(lab):
    lab.find_element(By.ID, "open-modal").click()
    WebDriverWait(lab, timeout=10).until(EC.element_to_be_clickable((By.ID, "m-yes"))).click()
    assert lab.find_element(By.ID, "modal-result").text == "Item deleted"


def test_t8_3_iframe_form(lab):
    WebDriverWait(lab, timeout=10).until(
        EC.frame_to_be_available_and_switch_to_it((By.CSS_SELECTOR, "[data-testid='frame']"))
    )
    lab.find_element(By.ID, "nl-email").send_keys("demo@aitg.test")
    lab.find_element(By.CSS_SELECTOR, "[data-testid='frame-submit']").click()
    assert "Thanks!" in lab.find_element(By.ID, "nl-msg").text


def test_t8_4_shadow_dom_button(lab):
    shadow_root = lab.find_element(By.CSS_SELECTOR, "aitg-rating").shadow_root
    shadow_root.find_element(By.CSS_SELECTOR, "[data-testid='rate-up']").click()
    assert shadow_root.find_element(By.CSS_SELECTOR, "[data-testid='rating']").text == "1 like"


def test_t8_5_new_tab_link(lab):
    original_window = lab.current_window_handle
    lab.find_element(By.CSS_SELECTOR, "[data-testid='help-link']").click()
    WebDriverWait(lab, timeout=10).until(EC.number_of_windows_to_be(2))
    new_window = next(h for h in lab.window_handles if h != original_window)
    lab.switch_to.window(new_window)
    WebDriverWait(lab, timeout=10).until(EC.url_contains("help.html"))
    WebDriverWait(lab, timeout=10).until(EC.visibility_of_element_located((By.CSS_SELECTOR, "h1")))


def test_t8_6_file_picker(lab, tmp_path):
    sample = tmp_path / "sample.txt"
    sample.write_text("sample")
    lab.find_element(By.ID, "file").send_keys(str(sample))
    assert "sample.txt" in lab.find_element(By.ID, "file-name").text
