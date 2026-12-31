const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const read=f=>fs.readFileSync('src/'+f+'.js','utf8');
for(const q of [0,1,2,3,4])for(const semente71 of [0,1,2,3,4,-1,'2',true,null]){
 const old=JSON.stringify({q,semente71,gold:81,dead:[1]}),db={elden70:old,elden69:'{"gold":10}'};
 const c={structuredClone,enemies:[],room:null,snapshot63:p=>p,localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v}};
 vm.runInNewContext(read('estado')+';this.player=p;this.write=save;'+read('semente71'),c);
 const p=c.player;
 assert.equal(p.semente71,q>=3&&[1,2,3].includes(semente71)?semente71:0);
 assert.equal(p.dead.includes(4),q===4);
 assert(c.write());assert.equal(JSON.parse(db.elden71).gold,81);assert.equal(db.elden70,old);
 db.elden71='{}';assert(!c.write());assert.equal(db.elden71,'{}');
 Object.assign(p,{x:1154,y:285,vale:{zone:0}});
 assert.equal(c.nearSeed71(),q>=3&&!p.semente71);
 for(const k of ['coast','harbor','inCave']){p[k]=true;assert(!c.nearSeed71());p[k]=false}
 p.vale.zone=1;assert(!c.nearSeed71());
 p.vale.zone=0;p.x-=26;assert(!c.nearSeed71());
}
console.log('45 casos de migração, memória, disputa de escrita e alcance OK')
