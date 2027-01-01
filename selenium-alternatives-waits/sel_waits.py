import sys
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
o=webdriver.ChromeOptions();o.add_argument('--headless=new');o.add_argument('--no-sandbox')
import os;o.binary_location=os.environ['CHROME']
d=webdriver.Chrome(options=o)
try:
    d.get(sys.argv[1])
    w=WebDriverWait(d,5)
    w.until(EC.element_to_be_clickable((By.ID,'go'))).click()
    w.until(EC.text_to_be_present_in_element((By.ID,'state'),'Order placed'))
finally:d.quit()
