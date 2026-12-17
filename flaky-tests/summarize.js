// Prints per-test counts from Playwright JSON reports: passed first try, flaky (passed on a retry),
// failed (all tries failed), total browser attempts. Usage: node summarize.js results
const fs = require('fs'), path = require('path');
const dir = process.argv[2] || 'results';
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.json')).sort()) {
  const r = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const by = {};
  (function walk(s) {
    (s.specs || []).forEach(sp => sp.tests.forEach(t => {
      const k = sp.title; by[k] = by[k] || { first: 0, flaky: 0, failed: 0, attempts: 0 };
      by[k].attempts += t.results.length;
      if (t.status === 'expected') by[k].first++;
      else if (t.status === 'flaky') by[k].flaky++;
      else if (t.status === 'unexpected') by[k].failed++;
    }));
    (s.suites || []).forEach(walk);
  })({ suites: r.suites });
  console.log('\n' + f + '  (wall ' + (r.stats.duration / 1000).toFixed(1) + ' s)');
  for (const [k, v] of Object.entries(by)) console.log('  ' + k.padEnd(45) + ` passed first try ${v.first}, flaky ${v.flaky}, failed ${v.failed}, attempts ${v.attempts}`);
}
