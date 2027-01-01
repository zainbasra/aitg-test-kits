import subprocess,os,sys,json
py=sys.executable
open('strict.ini','w').write('[pytest]\nfilterwarnings = error\nempty_parameter_set_mark = fail_at_collect\n')
O=[]
for k in sorted(os.listdir('mistakes')):
    row=[k]
    for n,d,c in(('pytest strict','pytest',[py,'-m','pytest','-p','no:cacheprovider','-c',os.path.abspath('strict.ini'),'--rootdir','.','.']),('unittest -W error','unittest',[py,'-W','error','-m','unittest']),('ruff pytest','pytest',[py,'-m','ruff','check','--no-cache','--isolated','--select','F,B','--output-format','concise','.']),('ruff unittest','unittest',[py,'-m','ruff','check','--no-cache','--isolated','--select','F,B','--output-format','concise','.'])):
        r=subprocess.run(c,cwd=f'mistakes/{k}/{d}',capture_output=True,text=True,env={**os.environ,'PYTHONDONTWRITEBYTECODE':'1'})
        codes=','.join(sorted({l.split(': ')[1].split()[0] for l in r.stdout.splitlines() if l.startswith(('test_','shop'))and ': ' in l})) if 'ruff' in n else ''
        row.append(f'{r.returncode} {codes}');O.append(dict(case=k,tool=n,code=r.returncode,out=r.stdout+r.stderr))
    print(' | '.join(x.ljust(16) for x in row))
json.dump(O,open('results-strict.json','w'),indent=1)
