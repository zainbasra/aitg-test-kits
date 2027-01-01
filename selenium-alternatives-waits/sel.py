import sys
from selenium import webdriver
from selenium.webdriver.common.by import By
o=webdriver.ChromeOptions();o.add_argument('--headless=new');o.add_argument('--no-sandbox')
import os;o.binary_location=os.environ['CHROME']
d=webdriver.Chrome(options=o)
try:
    d.get(sys.argv[1])
    d.find_element(By.ID,'go').click()
    assert d.find_element(By.ID,'state').text=='Order placed','text missing'
finally:d.quit()
