const EX=process.env.CHROME||undefined,U='http://127.0.0.1:8091/',fs=require('fs');
const src=fs.readFileSync('speed.js','utf8');const tool=process.argv[2];
const open=eval(src.match(/const open=([\s\S]*?);\nconst vp/)[1]);const vp=eval(src.match(/const vp=(.*?);\n/)[1]);const pss=eval(src.match(/const pss=([\s\S]*?);\n\(async/)[1]);
(async()=>{const o={tool};let b=await open(),g=await b.newPage();await vp(g);let t=performance.now();
for(let i=0;i<50;i++){await g.goto(U+'table?'+i);const r=await g.evaluate(()=>[...document.querySelectorAll('tr.row')].map(y=>[y.children[0].textContent,y.children[1].textContent]));if(r.length!=200)throw 1}o.evaluate50=Math.round(performance.now()-t);
for(const tagged of [true,false]){t=performance.now();let z;for(let i=0;i<20;i++)z=await g.pdf({format:'Letter',printBackground:true,tagged});o['pdf_tagged_'+tagged]=[Math.round(performance.now()-t),z.length];fs.writeFileSync(`out-${tool}-${tagged}.pdf`,z)}
await b.close();
for(const mode of ['one','many']){b=await open();const mk=()=>tool=='pw'?b.newContext():b.createBrowserContext();const c=await mk();for(let i=0;i<10;i++){const k=mode=='one'?c:(i?await mk():c);g=await k.newPage();await vp(g);await g.goto(U+'table')}await new Promise(r=>setTimeout(r,1500));o['mem_'+mode]=pss()[0];await b.close()}
console.log(JSON.stringify(o))})().catch(e=>{console.log('ERR',e);process.exit(1)});
