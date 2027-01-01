# Writes the same two test sets for five tools.
import json,os,shutil
API='http://127.0.0.1:8081';T='Bearer local-test-token'
# name, method, path, body, login, status, checks (field, kind, value), set
R=[('list','GET','/items',None,1,200,[('0.id','number',None),('0.name','string',None),('0.price','number',None)],'simple'),
('get one','GET','/items/1',None,1,200,[('id','eq',1),('name','eq','Widget'),('price','eq',9.99)],'simple'),
('create','POST','/items',{'name':'Lamp','price':5},1,201,[('name','eq','Lamp'),('price','eq',5)],'simple'),
('bad price','POST','/items',{'name':'Lamp','price':-5},1,400,[('error','string',None)],'full'),
('change','PUT','/items/2',{'name':'Gizmo','price':21},1,200,[('price','eq',21)],'simple'),
('read after change','GET','/items/2',None,1,200,[('price','eq',21)],'full'),
('delete without login','DELETE','/items/2',None,0,401,[],'full'),
('delete','DELETE','/items/3',None,1,204,[],'simple')]
shutil.rmtree('tests',ignore_errors=True)
for S in ('simple','full','nocheck'):
    full=S=='full';rs=[r for r in R if full or r[7]=='simple'];d=f'tests/{S}';ck=S!='nocheck'
    for t in('newman','bruno','hurl','pytest','playwright'):os.makedirs(f'{d}/{t}')
    it=[];hu=[];py=['import requests',f'API="{API}"',f'LOGIN={{"Authorization":"{T}"}}'];pw=["import {test,expect} from '@playwright/test';",f"const API='{API}',LOGIN={{Authorization:'{T}'}};","test.describe.configure({mode:'serial'});"]
    json.dump({'version':'1','name':'items','type':'collection'},open(f'{d}/bruno/bruno.json','w'))
    for n,(name,m,p,b,login,st,ch,_) in enumerate(rs,1):
        ch=ch if full else []
        js=lambda root,f:root+''.join(f'[{x}]' if x.isdigit() else '.'+x for x in f.split('.'))
        ex=[]
        if ck:
            ex=[f"pm.test('status',()=>pm.response.to.have.status({st}));"]+[f"pm.test('{f}',()=>pm.expect({js('pm.response.json()',f)}).to."+(f'equal({json.dumps(v)})' if k=='eq' else f"be.a('{k}')")+');' for f,k,v in ch]
        it.append({'name':name,'event':[{'listen':'test','script':{'exec':ex}}],'request':{'method':m,'url':API+p,'header':([{'key':'Authorization','value':T}] if login else [])+([{'key':'Content-Type','value':'application/json'}] if b else []),**({'body':{'mode':'raw','raw':json.dumps(b)}} if b else {})}})
        br=f'meta {{\n  name: {name}\n  type: http\n  seq: {n}\n}}\n\n{m.lower()} {{\n  url: {API}{p}\n  body: {"json" if b else "none"}\n}}\n'
        if login: br+=f'\nheaders {{\n  Authorization: {T}\n}}\n'
        if b: br+=f'\nbody:json {{\n  {json.dumps(b)}\n}}\n'
        if ck: br+='\ntests {\n'+f'  test("status",()=>expect(res.status).to.equal({st}));\n'+''.join(f'  test("{f}",()=>expect({js("res.body",f)}).to.'+(f'equal({json.dumps(v)})' if k=='eq' else f'be.a("{k}")')+');\n' for f,k,v in ch)+'}\n'
        open(f'{d}/bruno/{n}-{name.replace(" ","-")}.bru','w').write(br)
        h=f'# {name}\n{m} {API}{p}\n'+(f'Authorization: {T}\n' if login else '')+(json.dumps(b)+'\n' if b else '')
        if ck: h+=f'HTTP {st}\n'+('[Asserts]\n' if ch else '')+''.join(f'jsonpath "$.{f}" '.replace('$.0.','$[0].')+(f'== {json.dumps(v)}' if k=='eq' else {'number':'isNumber','string':'isString'}[k])+'\n' for f,k,v in ch)
        hu.append(h)
        fn=name.replace(' ','_');a=f'{m.lower()}(API+"{p}"'+(',headers=LOGIN' if login else '')+(f',json={b!r}' if b else '')+')'
        pg=lambda f:'r.json()'+''.join(f'[{x}]' if x.isdigit() else f'["{x}"]' for x in f.split('.'))
        py.append(f'\ndef test_{n}_{fn}():\n    r=requests.{a}'+(f'\n    assert r.status_code=={st}' if ck else '')+''.join(f'\n    assert '+(f'{pg(f)}=={v!r}' if k=='eq' else f'isinstance({pg(f)},{"(int,float)" if k=="number" else "str"})') for f,k,v in ch))
        o=[] if not login else ['headers:LOGIN']
        if b:o.append('data:'+json.dumps(b))
        pw.append(f"test('{name}',async({{request}})=>{{const r=await request.{m.lower()}(API+'{p}',{{{','.join(o)}}});"+(f'expect(r.status()).toBe({st});' if ck else '')+(f'const j=await r.json();' if ch else '')+''.join(f"expect({js('j',f)})."+(f'toBe({json.dumps(v)})' if k=='eq' else f"toEqual(expect.any({'Number' if k=='number' else 'String'}))")+';' for f,k,v in ch)+'});')
    json.dump({'info':{'name':'items','schema':'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},'item':it},open(f'{d}/newman/items.json','w'),indent=1)
    open(f'{d}/hurl/items.hurl','w').write('\n'.join(hu));open(f'{d}/pytest/test_items.py','w').write('\n'.join(py)+'\n');open(f'{d}/playwright/items.spec.js','w').write('\n'.join(pw)+'\n')
# part two: one typing mistake, and a folder without tests
shutil.copytree('tests/full','tests/typo')
def brk(f,a,b):
    s=open(f).read();assert a in s,f;open(f,'w').write(s.replace(a,b,1))
brk('tests/typo/newman/items.json','"name": "get one",','"name": "get one"')
brk('tests/typo/bruno/2-get-one.bru','get {','get ')
brk('tests/typo/hurl/items.hurl','HTTP 200','HTP 200')
brk('tests/typo/pytest/test_items.py','def test_2_get_one():','def test_2_get_one()')
brk('tests/typo/playwright/items.spec.js',"test('get one',","test('get one'")
for t in('newman','bruno','hurl','pytest','playwright'):os.makedirs(f'tests/empty/{t}')
json.dump({'info':{'name':'items','schema':'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},'item':[]},open('tests/empty/newman/items.json','w'))
shutil.copy('tests/full/bruno/bruno.json','tests/empty/bruno/')
