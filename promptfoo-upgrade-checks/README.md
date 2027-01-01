# Promptfoo upgrade checks: 0.127.0 and 0.128.0

Runs the same test files with two Promptfoo versions and compares the results. For https://aitestingguide.com/promptfoo-0-128-upgrade-checks/

## Run it

```
bash run.sh 0.127.0 0.128.0
```

You need Node.js 22.22.2 or newer and about 1.5 GB of disk space. The script installs both versions in the folder `work`. Linux, macOS or WSL.

You need no API key. `catch-requests.mjs` catches every request to OpenAI and gives back a fixed answer, so nothing is sent and nothing costs money.

## What it checks

- `checks.yaml`, `checks-csv.yaml`: 19 checks with fixed answers
- `openai-address.yaml`: which OpenAI address a model name uses
- `cache.yaml`: are saved answers of the old version used by the new version?

## Our result

`results.csv`: January 2, 2027, Node.js 22.23.5 on Linux. We chose the 19 cases after reading the release notes, so the number of changed cases says nothing about your own tests.

Not tested: real OpenAI answers, Azure, Google, Amazon, Docker, red teaming, OpenCode runs.
