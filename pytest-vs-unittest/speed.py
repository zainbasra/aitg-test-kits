import os
os.makedirs('sp/e1',exist_ok=True);os.makedirs('sp/w1',exist_ok=True)
open('sp/e1/test_p.py','w').write('\n'.join(f'def test_{i}():\n    pass\n' for i in range(1000)))
open('sp/e1/test_u.py','w').write('import unittest\nclass T(unittest.TestCase):\n'+'\n'.join(f'    def test_{i}(self):\n        pass\n' for i in range(1000)))
open('sp/w1/test_p.py','w').write('import time\n'+'\n'.join(f'def test_{i}():\n    time.sleep(0.25)\n' for i in range(40)))
open('sp/w1/test_u.py','w').write('import time,unittest\nclass T(unittest.TestCase):\n'+'\n'.join(f'    def test_{i}(self):\n        time.sleep(0.25)\n' for i in range(40)))
import subprocess,time,sys,os,statistics as s,json
py=sys.executable;J={}
for f in('e1','w1'):
    for n,c in(('unittest',['unittest','test_u']),('pytest',['pytest','-q','-p','no:cacheprovider','test_p.py']),('pytest -n 4',['pytest','-q','-p','no:cacheprovider','-n','4','test_p.py'])): J[(f,n)]=([py,'-m']+c,[])
for r in range(6):
    for k,(c,l) in (list(J.items()) if r%2 else list(J.items())[::-1]):
        t=time.perf_counter();x=subprocess.run(c,cwd='sp/'+k[0],capture_output=True);assert x.returncode==0;
        if r:l.append(round(time.perf_counter()-t,2))
o={f'{k[0]} {k[1]}':dict(runs=sorted(l),median=s.median(l)) for k,(c,l) in J.items()};json.dump(o,open('speed.json','w'),indent=1)
for k,v in o.items():print(k,v)
