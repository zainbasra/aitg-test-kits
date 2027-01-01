#!/usr/bin/env bash
# Compares two Promptfoo versions. No API key is used and nothing is sent to OpenAI.
set -u
OLD=${1:-0.127.0}; NEW=${2:-0.128.0}; D=$(cd "$(dirname "$0")" && pwd); cd "$D"; mkdir -p work
export PROMPTFOO_DISABLE_TELEMETRY=1 PROMPTFOO_DISABLE_UPDATE=1 OPENAI_API_KEY=not-a-real-key
for v in $OLD $NEW; do [ -d work/v$v/node_modules/promptfoo ] || npm install --prefix work/v$v promptfoo@$v --no-audit --no-fund >/dev/null 2>&1; done
pf(){ v=$1; shift; work/v$v/node_modules/.bin/promptfoo eval "$@" --no-progress-bar --no-table >/dev/null 2>&1; }
echo "== Checks"
for v in $OLD $NEW; do for c in checks checks-csv; do PROMPTFOO_CONFIG_DIR=$D/work/cfg$v pf $v -c $c.yaml --no-cache -o work/$c-$v.json; done; done
node compare.mjs $OLD $NEW
echo "== OpenAI address"
for v in $OLD $NEW; do export CAP=$D/work/req-$v.log; rm -f $CAP; echo "-- $v"; PROMPTFOO_CONFIG_DIR=$D/work/cfg$v NODE_OPTIONS="--import $D/catch-requests.mjs" pf $v -c openai-address.yaml --no-cache -j 1; cut -d' ' -f1,2 $CAP; done
echo "== Saved answers: requests per run"
rm -rf work/shared; n=0
for v in $OLD $OLD $NEW $NEW; do n=$((n+1)); export CAP=$D/work/cache-$n.log; rm -f $CAP; touch $CAP; PROMPTFOO_CONFIG_DIR=$D/work/shared NODE_OPTIONS="--import $D/catch-requests.mjs" pf $v -c cache.yaml -j 1; echo "run $n with $v: $(wc -l < $CAP | tr -d ' ')"; done
