const EX=process.env.CHROME||undefined,U='http://127.0.0.1:8091/',fs=require('fs');
const tool=process.argv[2];
const open=tool=='pw'?()=>require('playwright').chromium.launch({executablePath:EX,args:['--no-sandbox']}):()=>{const p=require('puppeteer');return (p.default||p).launch({executablePath:EX,args:['--no-sandbox']})};
const vp=g=>tool=='pw'?g.setViewportSize({width:1280,height:720}):g.setViewport({width:1280,height:720});
const pss=()=>{let s=0,n=0;const kids={};for(const d of fs.readdirSync('/proc'))if(/^\d+$/.test(d))try{const st=fs.readFileSync(`/proc/${d}/stat`,'utf8');const pp=st.slice(st.lastIndexOf(')')+2).split(' ')[1];(kids[pp]??=[]).push(d)}catch{}
 const w=id=>{try{s+=+fs.readFileSync(`/proc/${id}/smaps_rollup`,'utf8').match(/\nPss:\s+(\d+)/)[1];n++}catch{}(kids[id]||[]).forEach(w)};w(String(process.pid));return [Math.round(s/1024),n]};
(async()=>{const o={tool};let t=performance.now();const T=k=>{o[k]=Math.round(performance.now()-t);t=performance.now()};
let b=await open();let g=await b.newPage();await g.goto(U+'table');await b.close();T('start');
b=await open();g=await b.newPage();await vp(g);t=performance.now();
for(let i=0;i<50;i++){await g.goto(U+'table?'+i);const r=await g.$$eval('tr.row',x=>x.map(y=>[y.children[0].textContent,y.children[1].textContent]));if(r.length!=200)throw 1}T('read50');
let sz=0;for(let i=0;i<20;i++)sz=(await g.screenshot({fullPage:true})).length;T('shot20');o.shot=sz;
for(let i=0;i<20;i++)sz=(await g.pdf({format:'Letter',printBackground:true})).length;T('pdf20');o.pdf=sz;
await b.close();
b=await open();for(let i=0;i<10;i++){g=await b.newPage();await vp(g);await g.goto(U+'table')}await new Promise(r=>setTimeout(r,1500));[o.mem,o.procs]=pss();o.ver=await b.version();await b.close();console.log(JSON.stringify(o))})().catch(e=>{console.log('ERR',e);process.exit(1)});
