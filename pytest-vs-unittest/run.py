import subprocess,os,sys,re,json
py=sys.executable;R=[]
def go(d,cmd):
    r=subprocess.run(cmd,cwd=d,capture_output=True,text=True,env={**os.environ,'PYTHONDONTWRITEBYTECODE':'1'});return r.returncode,r.stdout+r.stderr
for k in sorted(os.listdir('mistakes')):
    row=[k]
    for n,d,c in(('pytest','pytest',[py,'-m','pytest','-p','no:cacheprovider']),('unittest','unittest',[py,'-m','unittest']),('unittest files with pytest','unittest',[py,'-m','pytest','-p','no:cacheprovider'])):
        code,out=go(f'mistakes/{k}/{d}',c);w=bool(re.search(r'[Ww]arning|skipped',out));row.append(('red' if code else 'hint' if w else 'silent')+f' ({code})');R.append(dict(case=k,tool=n,code=code,out=out))
    print(' | '.join(x.ljust(16) for x in row))
json.dump(R,open('results.json','w'),indent=1)
