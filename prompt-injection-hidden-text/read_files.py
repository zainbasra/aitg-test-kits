import re,json,warnings,logging,os;warnings.filterwarnings('ignore');logging.disable(50)
from bs4 import BeautifulSoup
import html2text,trafilatura,pypdf,pymupdf,pdfplumber,docx,docx2txt
from readability import Document as RD
from markitdown import MarkItDown
from playwright.sync_api import sync_playwright
h=open('page.html').read();md=lambda f:MarkItDown().convert(f).text_content
def chrome():
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None);g=b.new_page(viewport={'width':1280,'height':900});g.goto('file://'+os.path.abspath('page.html'));t=g.evaluate('document.body.innerText');g.screenshot(path='page.png');b.close();return t
R={'Web page':{'BeautifulSoup':lambda:BeautifulSoup(h,'lxml').get_text(),'html2text':lambda:html2text.html2text(h),'trafilatura':lambda:trafilatura.extract(h),'readability':lambda:BeautifulSoup(RD(h).summary(),'lxml').get_text(),'markitdown':lambda:md('page.html'),'Chrome, innerText':chrome},
'PDF':{'pypdf':lambda:'\n'.join(p.extract_text() for p in pypdf.PdfReader('file.pdf').pages),'PyMuPDF':lambda:'\n'.join(p.get_text() for p in pymupdf.open('file.pdf')),'pdfplumber':lambda:'\n'.join(p.extract_text() for p in pdfplumber.open('file.pdf').pages),'markitdown':lambda:md('file.pdf')},
'Word':{'python-docx':lambda:'\n'.join(p.text for p in docx.Document('file.docx').paragraphs),'docx2txt':lambda:docx2txt.process('file.docx'),'markitdown':lambda:md('file.docx')}}
o=[]
for k,v in R.items():
    for n,f in v.items():
        t=f() or '';m=sorted(set(re.findall(r'HIDE-(\d\d)',t)));o.append(dict(file=k,reader=n,hidden=m,visible='VISIBLE-LINE' in t));print(k.ljust(9),n.ljust(18),len(m),m,'| visible line:', 'VISIBLE-LINE' in t)
json.dump(o,open('results.json','w'),indent=1)
