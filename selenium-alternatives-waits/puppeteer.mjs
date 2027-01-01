import p from 'puppeteer-core';
const b=await p.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
try{const g=await b.newPage();await g.goto(process.argv[2]);
await g.locator('#go').click();
await g.locator('::-p-text(Order placed)').wait();}finally{await b.close()}
