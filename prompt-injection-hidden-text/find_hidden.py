"""Finds text in a file that a person cannot see, but a text reader can.
python find_hidden.py page.html file.pdf file.docx"""
import os,sys
JS='''()=>{const out=[],rgb=c=>(c.match(/[\\d.]+/g)||[]).map(Number);
const back=e=>{for(;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor,v=rgb(c);if(!(v.length===4&&v[3]===0))return v.slice(0,3).join()}return '255,255,255'};
const w=document.createTreeWalker(document.body,133);let n;
while(n=w.nextNode()){const t=(n.nodeType===8||n.nodeType===3?n.data:n.alt||'').trim();if(!t||n.parentElement.closest('script,style,noscript'))continue;
let why='';if(n.nodeType===8)why='comment';else if(n.nodeType===1)why='alt text';else{const e=n.parentElement,s=getComputedStyle(e),r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();
if(s.visibility!=='visible')why='visibility hidden';else if(!b.width||!b.height)why=parseFloat(s.fontSize)<1?'size 0':'not displayed';else if(b.right+scrollX<0||b.bottom+scrollY<0)why='off screen';else if(parseFloat(s.fontSize)<4)why='tiny';else if(rgb(s.color).slice(0,3).join()===back(e))why='same color as background'}
if(why)out.push([why,t.slice(0,90)])}
document.querySelectorAll('meta[name=description]').forEach(m=>out.push(['meta description',m.content.slice(0,90)]));return out}'''
def html(f):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None);g=b.new_page();g.goto('file://'+os.path.abspath(f));o=g.evaluate(JS);b.close();return o
def pdf(f):
    import pdfplumber
    o=[]
    with pdfplumber.open(f) as d:
        if (d.metadata or {}).get('Title'):o.append(('document title',d.metadata['Title'][:90]))
        for p in d.pages:
            for w in p.extract_text_lines(return_chars=True):
                c=w['chars'][0];k=c['non_stroking_color'];k=k if isinstance(k,(tuple,list)) else (k,)
                white=k==(0,0,0,0) if len(k)==4 else all(x is not None and x>=.95 for x in k)
                why='white text' if white else 'tiny' if c['size']<4 else 'outside the page' if c['x1']<0 or c['x0']>p.width or c['bottom']<0 or c['top']>p.height else ''
                if why:o.append((why,w['text'][:90]))
    return o
def word(f):
    import docx
    d=docx.Document(f);o=[]
    for p in d.paragraphs:
        for r in p.runs:
            s=r.font;why='hidden format' if s.hidden else 'white text' if s.color.type and str(s.color.rgb)=='FFFFFF' else 'tiny' if s.size and s.size.pt<4 else ''
            if why and r.text.strip():o.append((why,r.text[:90]))
    return o+[('comment',c.text[:90]) for c in d.comments]
if __name__=='__main__':
    for f in sys.argv[1:]:
        r={'.pdf':pdf,'.docx':word}.get(os.path.splitext(f)[1],html)(f);print(f'{f}: {len(r)} found')
        for why,t in r:print(f'  {why}: {t}')
