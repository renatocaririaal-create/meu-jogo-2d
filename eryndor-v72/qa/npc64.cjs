const vm=require('node:vm'),fs=require('fs'),assert=require('assert/strict');
const code=name=>fs.readFileSync("src/"+name+".js","utf8");
const p={time:9,channel:0,tide:0,coast:true,harbor:false,beacon:false};
let response;
const ctx={p,dialog:(name,msg,actions)=>response={name,msg,actions}};
vm.runInNewContext(code("npc64")+code("boia70")+code("enseada").split("function stopPilot")[0],ctx);
assert.equal(ctx.watchDina64(),"sonda");p.time=19;assert.equal(ctx.watchDina64(),"vigia");
assert.equal(ctx.inesWatch64(),"");
p.beacon=true;
const hints=new Set();
for(let i=0;i<4;i++){
 p.signal64=i;
 for(let j=0;j<4;j++){
  p.channel=j;
  ctx.dockTalk();
  assert.equal(response.actions[0][0],["Conduzir canoa","Retomar sondagem","Retomar sondagem","Viajar para Âmbar"][j]);
  assert(response.msg.startsWith(ctx.watches64()));hints.add(ctx.watches64());
 }
 p.harbor=true;p.coast=false;
 ctx.dockTalk();assert.equal(response.actions[0][0],"Viajar para Lúmen");
 assert.ok(ctx.inesWatch64());p.harbor=false;p.coast=true;
}
assert.equal(hints.size,4);assert.equal(ctx.watchDina64(),"carta");
console.log("OK 3 tarefas, 4 memórias, 16 rotas de Lúmen, 4 retornos e reações de Inês");
