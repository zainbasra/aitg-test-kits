import {remote} from 'webdriverio';import {expect} from 'expect-webdriverio';
const b=await remote({logLevel:'error',capabilities:{browserName:'chrome','goog:chromeOptions':{binary:process.env.CHROME,args:['headless','no-sandbox']},'wdio:chromedriverOptions':{binary:process.env.DRIVER}}});
try{await b.url(process.argv[2]);
await b.$('#go').click();
await expect(b.$('#state')).toHaveText('Order placed');}finally{await b.deleteSession()}
