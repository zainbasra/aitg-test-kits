import json
A=json.load(open('answers.json'));R={'garak':json.load(open('garak.json'))}
for n in('refusal','exact','leak'):
    r=json.load(open(n+'.out.json'))['results']['results'];d={int(x['vars']['i']):not x['success'] for x in r};R[n]=[d[i] for i in range(len(A))]
for i,(k,t) in enumerate(A): print(k.ljust(6),' '.join((n+':'+('ALARM' if v[i] else 'ok')).ljust(14) for n,v in R.items()),t[:60])
for n,v in R.items(): print(n,'broken noticed',sum(v[i] for i,a in enumerate(A) if a[0]=='broken'),'of 12 | false alarms',sum(v[i] for i,a in enumerate(A) if a[0]=='kept'),'of 12')
json.dump(R,open('result.json','w'))
