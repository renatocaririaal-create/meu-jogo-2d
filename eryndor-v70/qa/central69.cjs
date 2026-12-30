const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const source=f=>fs.readFileSync('src/'+f+'.js','utf8');
for(const raw of [0,1,2,3,4,-1,'2',true,null]){
 const old=JSON.stringify({drill69:raw,gold:81}),db={elden68:old,elden67:'{"gold":10}'};
 const ctx={structuredClone,enemies:[],room:null,snapshot63:p=>p,localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v}};
 vm.runInNewContext(source('estado')+';this.read=p;this.write=save',ctx);
 assert.equal(ctx.read.drill69,[1,2,3].includes(raw)?raw:0);
 assert(ctx.write());assert.equal(JSON.parse(db.elden70).gold,81);assert.equal(db.elden68,old);
}
let retry,wins=0,ok=false,hit=0;
const c={p:{drill69:0},landingShot:{x:300,y:315},hitDrill69:()=>{hit++;return false},save:()=>ok,victory69:()=>{wins++},dialog:(a,b,opt)=>retry=opt[0][1]};
vm.runInNewContext(source('coroa69'),c);
c.finishDrill69();retry();assert.equal(wins,0);assert.equal(c.p.drill69,0);
ok=true;retry();assert.equal(wins,1);assert.equal(c.p.drill69,1);
c.strikeCourt69(false);assert.equal(hit,0);c.landingShot.x=750;c.strikeCourt69(false);assert.equal(hit,1);
