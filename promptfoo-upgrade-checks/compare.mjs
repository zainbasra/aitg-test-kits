import fs from 'fs';
const [o,n]=process.argv.slice(2);let total=0,changed=0;
for(const c of ['checks','checks-csv']){
  const [A,B]=[o,n].map(v=>JSON.parse(fs.readFileSync(`work/${c}-${v}.json`)).results.results);
  A.forEach((a,i)=>{total++;const d=a.success!==B[i].success;if(d)changed++;
    console.log(d?'CHANGED':'same   ',a.testCase?.description||JSON.stringify(a.vars),a.success?'pass':'fail','->',B[i].success?'pass':'fail')});
}
console.log(`${changed} of ${total} changed`);
