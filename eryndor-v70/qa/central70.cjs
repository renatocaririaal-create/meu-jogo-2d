const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const source=f=>fs.readFileSync('src/'+f+'.js','utf8');
for(const tide of [0,1,2,3])for(const buoy70 of [0,1,2,3,4,-1,'2',true,null]){
 const old=JSON.stringify({tide,buoy70,gold:81}),db={elden69:old,elden68:'{"gold":10}'};
 const ctx={structuredClone,enemies:[],room:null,snapshot63:p=>p,localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v}};
 vm.runInNewContext(source('estado')+';this.read=p;this.write=save',ctx);
 assert.equal(ctx.read.buoy70,tide>=2&&[1,2,3].includes(buoy70)?buoy70:0);
 assert(ctx.write());assert.equal(JSON.parse(db.elden70).gold,81);assert.equal(db.elden69,old);
}
const c={p:{tide:2,buoy70:0,harbor:true,x:1005,y:306},jettyNear:()=>c.p.coast};
vm.runInNewContext(source('boia70'),c);
assert(c.nearBuoy70());c.p.buoy70=1;assert(!c.nearBuoy70());assert(!c.bellActions70().length);
c.p.harbor=false;c.p.coast=true;
for(const step of [1,2,3]){c.p.buoy70=step;assert.equal(c.bellActions70().length,1)}
const ctx={p:{channel:3,routeKey:'watch'},ports:[null,{x:310,y:309},null,{x:620,y:385}],battleScene:()=>'porto'};
vm.runInNewContext(source('rotas'),ctx);
assert.equal(ctx.nextGate().x,620);
ctx.ports[3].x=735;assert.equal(ctx.nextGate().x,735);
ctx.p.routeKey='apothecary';assert.equal(ctx.nextGate().y,309);
ctx.p.routeKey='bell70';assert.equal(ctx.nextGate().x,411);
ctx.p.channel=0;assert.equal(ctx.nextGate().x,48);
ctx.battleScene=()=>'costa';assert.equal(ctx.nextGate().x,485);
