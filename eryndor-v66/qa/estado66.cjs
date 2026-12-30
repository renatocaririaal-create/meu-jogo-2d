const fs=require("fs"),vm=require("vm"),assert=require("assert/strict");
const base=fs.readFileSync("src/estado.js","utf8")+";this.out={save,p}";
for(const [watch,temper66,resin,tech] of [
 [null,1,0,0],[{resin:"1"},0,0,0],[{resin:4},1,0,0],[{resin:1},2,1,0],
 [{resin:2},1,2,1],[{resin:2},2,2,2],[{resin:2},3,2,0],
 [{resin:2,paid:true,marks:-2,hunts:"3"},0,2,0]]){
 const old=JSON.stringify({watch,temper66,wind65:3,gold:91});
 let db={elden65:old,elden64:'{"gold":1}'},fail=true;
 const c=vm.createContext({structuredClone,room:null,enemies:[],snapshot63:s=>s,localStorage:{getItem:k=>db[k],setItem:(k,v)=>{if(fail)throw Error("quota");db[k]=v}}});
 vm.runInContext(base,c);
 const {save,p}=c.out;
 assert.equal(p.watch.resin,resin);assert.equal(p.temper66,tech);assert.equal(p.wind65,3);
 assert(Array.isArray(p.watch.hunts));if(p.watch.paid)assert.equal(p.watch.marks,7);
 assert(!save());assert.equal(db.elden66,undefined);fail=false;assert(save());
 assert.equal(JSON.parse(db.elden66).gold,91);assert.equal(db.elden65,old);
}
console.log("OK oito perfis, precedência, resina, pedras, técnica, quota e retomada");
