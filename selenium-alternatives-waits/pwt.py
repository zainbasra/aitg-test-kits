import sys,os
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ['CHROME']);g=b.new_page()
    g.goto(sys.argv[1])
    g.get_by_role('button',name='Place order').click()
    expect(g.get_by_role('status')).to_have_text('Order placed')
    b.close()
