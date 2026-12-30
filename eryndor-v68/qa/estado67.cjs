const fs=require("fs"),vm=require("vm"),assert=require("assert/strict");
const src=fs.readFileSync("src/estado.js","utf8")+";this.out={p,save}";
for(const [victories,alloy67,active] of [[5,true,true],[15,true,true],[1,true,false],[4,true,false],["5",true,false],[5,1,false],[5,false,false]]){
 const old=JSON.stringify({vale:{victories},alloy67,gold:52});
 const db={elden66:old,elden65:'{"gold":1}'};
 const load=()=>vm.runInNewContext(src,{structuredClone,enemies:[],room:null,snapshot63:s=>s,localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v}});
 const {p,save}=load();
 assert.equal(p.alloy67,active);assert.equal(p.gold,52);p.gold++;
 assert(save());assert.equal(db.elden66,old);
 assert.equal(load().p.gold,53);assert.equal(load().p.alloy67,active);
}
console.log("OK 7 perfis, prioridade 67 > 66 > 65, liga validada, chave anterior intacta");
