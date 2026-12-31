const {test,expect}=require('@playwright/test');
const N=['css','js','banner','image','font','clock','picture'],S=['S1', 'S2', 'S3', 'S4'];const RUNS=process.env.BASE?1:4;
async function ready(page,noise){const n=noise.split(',');
 if(n.includes('banner'))await expect(page.getByTestId('banner')).toBeVisible();
 await page.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
 await page.evaluate(()=>document.fonts.ready);}
const masks=p=>[p.getByTestId('clock'),p.getByTestId('live'),p.getByTestId('ad')];
for(const n of N)for(const s of S)for(let b=0;b<5;b++)for(let r=0;r<RUNS;r++)
test(`noise|${n}|${s}|${b}|${r}`,async({page})=>{await page.goto('/?noise='+n);const f=`${n}-${s}-${b}.png`;const c=page.locator('.card');
 if(s==='S1')return expect(await c.screenshot()).toMatchSnapshot(f);
 if(s!=='S2')await ready(page,n);
 await expect(c).toHaveScreenshot(f,s==='S4'?{mask:masks(page)}:{});});
const ALL=N.join(',');
for(const [k,o] of [['default',{}],['0.05',{threshold:.05}],['0.04',{threshold:.04}]]){
 for(let b=0;b<5;b++)for(let r=0;r<RUNS;r++)test(`all|${k}|none|${b}|${r}`,async({page})=>{await page.goto('/?noise='+ALL);await ready(page,ALL);await expect(page.locator('.card')).toHaveScreenshot(`all-${k}-${b}.png`,{mask:masks(page),...o});});
 if(!process.env.BASE)for(const g of ['price','color','padding','hidden'])for(let r=0;r<4;r++)test(`all|${k}|${g}|0|${r}`,async({page})=>{await page.goto(`/?noise=${ALL}&bug=${g}`);await ready(page,ALL);await expect(page.locator('.card')).toHaveScreenshot(`all-${k}-0.png`,{mask:masks(page),...o});});}
const NOV={A:{},B:{maxDiffPixelRatio:.01},C:{m:1},D:{m:1,threshold:.05}};
for(const [k,o] of Object.entries(NOV))for(const g of process.env.BASE?['']:['','stamp','shadow','price','color','padding','hidden'])test(`nov|${k}|${g||'same'}|0|0`,async({page})=>{await page.goto('/?stamp=1&bug='+g);const {m,...x}=o;await expect(page.locator('.card')).toHaveScreenshot(`nov-${k}.png`,m?{...x,mask:masks(page)}:x);});
