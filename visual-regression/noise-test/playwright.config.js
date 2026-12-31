const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:".",workers:4,fullyParallel:true,retries:0,reporter:[['json',{outputFile:process.env.OUT||'out.json'}]],snapshotPathTemplate:'snap/{arg}{ext}',
use:{baseURL:'http://127.0.0.1:8790',viewport:{width:520,height:760}}});
