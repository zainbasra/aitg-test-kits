const EX=process.env.CHROME||undefined,U='http://127.0.0.1:8091/';
const {chromium}=require('playwright');const pup=require('puppeteer');
const pages=['control','late','disabled','moving','covered','banner','two','hidden','dead'];
(async()=>{const p=await(pup.default||pup).launch({executablePath:EX,args:['--no-sandbox']});const w=await chromium.launch({executablePath:EX,args:['--no-sandbox']});
const ways={pwLocator:[w,(g)=>g.locator('button.buy').click({timeout:3000})],ppLocator:[p,(g)=>g.locator('button.buy').setTimeout(3000).click()],ppClick:[p,(g)=>g.click('button.buy')]};
const out=[];for(let run=1;run<=3;run++)for(const t of pages)for(const [n,[b,f]] of Object.entries(ways)){const g=await b.newPage();await g.goto(U+t);const t0=Date.now();let err='';try{await f(g)}catch(e){err=(e.message+(e.cause?' / '+e.cause.message:'')).replace(/\x1b\[\d+m/g,'').slice(0,400)}const ms=Date.now()-t0;await new Promise(r=>setTimeout(r,300));const hits=await g.evaluate('hits');const res=err?'error':(hits.length==1&&hits[0]=='right'?'right':'silent');out.push({run,t,n,res,hits,ms,err});await g.close()}
require('fs').writeFileSync('my-traps.json',JSON.stringify(out,null,1));
for(const t of pages)console.log(t.padEnd(9),Object.keys(ways).map(n=>n+': '+out.filter(o=>o.t==t&&o.n==n).map(o=>o.res+(o.hits.length?'['+o.hits+']':'')+' '+o.ms).join(', ')).join(' || '));
for(const t of ['late','banner','two','hidden'])for(const n in ways){const e=out.find(o=>o.t==t&&o.n==n&&o.err);if(e)console.log(t,n,e.err)}
await p.close();await w.close()})();
