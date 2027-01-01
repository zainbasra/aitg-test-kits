#!/bin/bash
# every tool, every case, three times
mkdir -p logs; : > results.csv
for r in 1 2 3; do for t in selenium seleniumbase helium playwright robot puppeteer webdriverio testcafe nightwatch; do for c in ready late disabled covered moving result script; do
s=$(date +%s.%N); timeout 120 ./run.sh $t $c > logs/$t-$c-$r.txt 2>&1; x=$?
echo "$t,$c,$r,$x,$(echo "$(date +%s.%N)-$s" | bc | cut -c1-5)" >> results.csv; done; done; done; echo done >> results.csv
