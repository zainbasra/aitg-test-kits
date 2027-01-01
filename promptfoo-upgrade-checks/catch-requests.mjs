import fs from 'fs'; import {createRequire} from 'module';
const real=globalThis.fetch;
const mk=(u,b)=>{ let j={};try{j=JSON.parse(b)}catch{}; fs.appendFileSync(process.env.CAP,`${new URL(u).host}${new URL(u).pathname} ${j.model??''} ${JSON.stringify(Object.keys(j))}\n`);
 const body=/responses/.test(u)?{id:'r',object:'response',status:'completed',model:j.model,output:[{type:'message',role:'assistant',content:[{type:'output_text',text:'Paris'}]}],usage:{input_tokens:5,output_tokens:1,total_tokens:6}}:{id:'c',choices:[{index:0,message:{role:'assistant',content:'Paris'},finish_reason:'stop'}],usage:{prompt_tokens:5,completion_tokens:1,total_tokens:6}};
 return new Response(JSON.stringify(body),{status:200,headers:{'content-type':'application/json'}})};
globalThis.fetch=async(u,o)=>{const s=String(u?.url??u); if(/openai\.com|openai\.azure\.com/.test(s)) return mk(s,o?.body); return real(u,o)};
