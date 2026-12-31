const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const src=name=>fs.readFileSync('src/'+name+'.js','utf8');
for(const fair of [0,1,2,null])for(const moss of [0,1,2,'2'])for(const victories of [3,19,51,67,115,-1,255,Number.MAX_SAFE_INTEGER])for(const carga72 of [0,1,2,3]){
 const state={vale:{fair,moss,victories},carga72,gold:14},old=JSON.stringify(state);
 const db={elden71:old,elden70:'{"gold":4}'};
 const c={structuredClone,localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v},room:null,enemies:[],snapshot63:p=>p};
 vm.runInNewContext(src('estado')+';this.read=p;this.write=save;',c);
 const a=c.read.vale;
 assert.equal(c.read.carga72,moss===2&&carga72<3?carga72:0);
 if(a.moss===2)assert.equal(a.victories&112,112);
 if(a.victories&64)assert(a.moss);
 if(a.moss)assert.equal(a.fair,2);
 if(a.fair===2)assert.equal(a.victories&48,48);
 assert.equal(a.victories&15,victories<0||victories>127?0:3);
 assert(c.write());assert.equal(db.elden71,old);assert.equal(JSON.parse(db.elden72).gold,14);
 db.elden72='{}';assert(!c.write());
}
console.log('512 importações com conflitos de escrita OK')
