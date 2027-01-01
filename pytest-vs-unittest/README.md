# Pytest vs Unittest: ten mistakes in a test
Article: https://aitestingguide.com/pytest-vs-unittest/

The shop code has a bug. Ten tests should find it, but each test has one common mistake. Which tool stops?

1. `pip install -r requirements.txt`
2. `python make.py` writes the folders with the mistakes, `python run.py` runs them with the default commands
3. `python strict.py` runs them again with stricter settings and Ruff
4. `python speed.py` measures the time (about 3 minutes)

Exit code 0 means green: a CI job would go on. The scripts write over results.json and results-strict.json.
In mistake 2, each file has the mistake that is typical for its style, so the two files are not the same there.

Our run, January 1, 2027: Python 3.13.18, pytest 9.2.0, pytest-xdist 3.9.0, Ruff 0.17.8, Linux, 2 CPUs.
