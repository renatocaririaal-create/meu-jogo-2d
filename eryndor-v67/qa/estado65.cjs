const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const code=fs.readFileSync('src/estado.js','utf8')+';this.result={save,p}';
for(const wind65 of [undefined,null,-1,'2',0,1,2,3,4]){
 const old=JSON.stringify({wind65,gold:72}),db={elden64:old};
 let writes=0;
 const c=vm.createContext({structuredClone,room:null,enemies:[],snapshot63:s=>s,localStorage:{getItem:k=>db[k],setItem:(k,v)=>{writes++;db[k]=v}}});
 vm.runInContext(code,c);
 const {save,p}=c.result;
 assert.equal(p.wind65,[1,2,3].includes(wind65)?wind65:0);
 assert(save());assert(save());assert.equal(writes,1);
 assert.equal(db.elden64,old);
 db.elden67='{"gold":93}';assert(!save());assert.equal(JSON.parse(db.elden67).gold,93);
 const d=vm.createContext({structuredClone,localStorage:c.localStorage});db.elden67='{';
 vm.runInContext(code,d);assert(!d.result.save());assert.equal(db.elden67,'{');
}
console.log('OK 9 migrações, repetição idêntica, concorrência, leitura inválida');
