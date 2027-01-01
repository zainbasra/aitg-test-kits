# OWASP LLM Top 10 (2026): tests for ten risks
Article: https://aitestingguide.com/owasp-llm-top-10/

- `chat/`: seven chat tests and two normal questions for Promptfoo, with two practice bots. `cd chat`, then `npx promptfoo@0.128.0 eval -c promptfooconfig.yaml --no-cache`
- `supply.py` (risk 4): does code run when a program only opens a model file? The test file is harmless, it only makes an empty file with the name ran.txt
- `poison.py` (risk 5): one bad help page among 200
- `vector.py` (risk 9): two customers in one search index (FAISS, Chroma, Qdrant)
- `output.js` (risk 10): eight chatbot answers, shown in a web page in five ways. Everything stays on 127.0.0.1

Python: `pip install -r requirements.txt`. JavaScript: `npm install`, `npx playwright install chromium`, `node output.js`.

Our run, January 1, 2027: Linux, Python 3.13.18, Node.js 22.23.5, Chrome for Testing 158.0.8127.88. No AI model was used. All data is made up. Results: results.txt
