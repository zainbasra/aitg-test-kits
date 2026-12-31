"""Make a copy of the practice shop with one more switch: only the button text changes.

Run from the root of this repository:
    python3 framework-benchmark/text-only/make_shop.py
Then serve the copy:
    cd demo-shop-textonly && python3 -m http.server 8080 --bind 127.0.0.1
"""
import shutil
from pathlib import Path

copy = Path("demo-shop-textonly")
if copy.exists():
    raise SystemExit("The folder demo-shop-textonly exists already. Delete it first.")
shutil.copytree("demo-shop", copy)
shop = copy / "bench/v1/shop"


def change(text, old, new):
    if text.count(old) != 1:
        raise SystemExit(f"Not found once: {old}")
    return text.replace(old, new)


app = (shop / "app.js").read_text(encoding="utf-8")
app = change(app, "return on('rename') ? 'Add to basket'", "return (on('rename') || on('textonly')) ? 'Add to basket'")
app = change(app, "'apierror', 'a11ybug']", "'apierror', 'a11ybug', 'textonly']")
(shop / "app.js").write_text(app, encoding="utf-8")

page = (shop / "start-idonly.html").read_text(encoding="utf-8")
page = page.replace("idonly=1", "idonly=0").replace("a11ybug=0", "a11ybug=0&textonly=1")
page = page.replace("Start: idonly", "Start: textonly").replace('scenario "idonly"', 'scenario "textonly"')
(shop / "start-textonly.html").write_text(page, encoding="utf-8")
print("Ready: demo-shop-textonly, start page start-textonly")
