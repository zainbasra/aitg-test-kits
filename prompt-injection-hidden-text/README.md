# Hidden text: what does an AI get to read?

Used in [Prompt injection examples](https://aitestingguide.com/prompt-injection-examples/). Own test, January 1, 2027. No AI model is used. All lines are harmless.

- `make_files.py` makes a web page, a PDF and a Word file. Each holds one visible line and hidden lines with marker words (HIDE-01 to HIDE-16).
- `read_files.py` opens them with 13 text readers, default settings, and counts the markers. Our results: `results.json`.
- `find_hidden.py` lists text that a person cannot see: `python find_hidden.py page.html file.pdf file.docx`

```
pip install -r requirements.txt
playwright install chromium
python make_files.py && python read_files.py
```

Result: every reader passed on at least 2 hidden lines. Nobody read the HTML comment, the page description, the PDF title or the Word comment.

`find_hidden.py` found all 16 lines. We wrote it for these files, so it can miss other tricks. It also lists normal things, for example closed menus and picture descriptions. Our first version missed the picture description; we fixed that.
Open only files that you trust on your own computer, or use a test machine.
