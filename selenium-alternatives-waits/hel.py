import sys,os
from helium import start_chrome,click,Text,kill_browser
from selenium.webdriver import ChromeOptions
o=ChromeOptions();o.add_argument('--no-sandbox');o.binary_location=os.environ['CHROME']
start_chrome(sys.argv[1],headless=True,options=o)
try:
    click('Place order')
    assert Text('Order placed').exists(),'text missing'
finally:kill_browser()
