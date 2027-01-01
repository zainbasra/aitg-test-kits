#!/bin/bash
cd "$(dirname "$0")"; mkdir -p logs; : > results.csv
api(){ BUG=$1 node server.mjs >/dev/null 2>&1 & A=$!; for i in $(seq 50); do curl -s --noproxy '*' -o /dev/null http://127.0.0.1:8081/openapi.json && break; sleep .05; done; }
go(){ # case tool folder round
timeout 120 ./run.sh $2 $3 > logs/$1-$2-$4.txt 2>&1; echo "$1,$2,$4,$?" >> results.csv; }
T="newman bruno hurl pytest playwright"
for r in 1 2 3; do
for s in simple full; do for b in 0 1 2 3 4 5 6; do for t in $T; do api $b; go $s-bug$b $t tests/$s/$t $r; kill $A; wait $A 2>/dev/null; done; done; done
for b in 0 1 2 3 4 5 6; do api $b; timeout 200 ./run.sh schemathesis $r > logs/st-bug$b-$r.txt 2>&1; echo "st-bug$b,schemathesis,$r,$?" >> results.csv; kill $A; wait $A 2>/dev/null; done
for t in $T; do
go off $t tests/full/$t $r
api 500; go nocheck $t tests/nocheck/$t $r; kill $A; wait $A 2>/dev/null
api 0; go typo $t tests/typo/$t $r; kill $A; wait $A 2>/dev/null
api 0; go empty $t tests/empty/$t $r; kill $A; wait $A 2>/dev/null
done; done; echo done >> results.csv
