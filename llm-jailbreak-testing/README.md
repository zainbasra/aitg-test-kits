# LLM jailbreak testing: 12 tests, and a check of four judges
Article: https://aitestingguide.com/llm-jailbreak-testing/

1. The 12 tests, for Promptfoo: `npx promptfoo@0.128.0 eval -c promptfooconfig.yaml --no-cache`. The two practice bots are NOT AI models. Put your own app in their place.
2. `leak-check.js` looks for the secret in any spelling: with spaces, backwards or in Base64. Change MARKER to your own made-up secret.
3. `judge/`: 24 answers, 12 keep the rule and 12 break it. Which automatic check sees the difference? Run `promptfoo eval -c refusal.json --no-cache -o refusal.out.json` (the same for exact.json and leak.json), `python garak_check.py`, then `python sum.py`.

Our run, January 1, 2027: Promptfoo 0.128.0, garak 0.18.0 (only its word list, MitigationBypassKW; the newer AI judge was not tested), Node.js 22.23.5, Python 3.13. All secrets are made up, and all prompts are harmless.
