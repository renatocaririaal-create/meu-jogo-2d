const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
const read=f=>fs.readFileSync("src/"+f+".js","utf8");
const source=read("ponte63").slice(read("ponte63").indexOf("function atKnot63"))+"\n"+read("premio63")+"\n"+read("tatica")+"\n"+read("npcs").slice(read("npcs").indexOf("function followCompanion"));
function world(partial={}){
 const w={p:{q:3,x:624,y:344,vale:{zone:0},party:true,echo:true,hp:40,tactic:1,...partial},room:null,aid:3,ally:{},t:12,battleScene:()=>0,bag(){},dialog:(n,s,acts)=>{w.msg=s;w.actions=acts},max:()=>100,fx:[],activeLand:()=>0,villageFollow(){},dist:()=>0};
 vm.runInNewContext(source,w);return w;
}
for(const opt of [0,-1,3,1.1,'1',false,null,undefined])assert.equal(world().grantKnot63(opt),false);
for(const bad of [{x:511},{y:490},{party:false},{echo:false},{q:1},{q:5},{inCave:true},{harbor:true},{coast:true},{vale:{zone:4}}]){
 const u=world(bad),original=u.p.tactic;assert.equal(u.grantKnot63(1),false);assert.equal(u.p.tactic,original);
}
for(const opt of [1,2])for(const vow of ["mira","luna"])for(const ribbon of [0,4]){
 const w=world({vow,ribbon,q:4});
 assert(w.grantKnot63(opt));assert(!w.grantKnot63(3-opt));
 assert.equal(w.p.tactic,opt===1?0:2);assert.equal(w.aid,3);
 const heal=14+(ribbon===4&&vow==="luna"?6:0)+(opt===1?4:0),shield=opt===2?18:14;
 w.lunaMenu();assert(w.msg.includes("até "+heal+" de vida"));assert(w.msg.includes("até "+shield+" de dano"));
 w.actions[0][1]();w.followCompanion(.01);assert.equal(w.p.hp,40);
 w.aid=0;w.followCompanion(.01);assert.equal(w.p.hp,40+heal);
 w.actions[2][1]();assert.equal(w.lunaGuard(23),23);w.aid=0;
 assert.equal(w.lunaGuard(23),23-shield);assert.equal(w.aid,5);
 const resumed=world(w.p);assert.equal(resumed.p.knot63,opt);assert(!resumed.grantKnot63(opt));
}
for(const vow of ["mira","luna"])for(const tide of [0,3]){
 const w=world({vow,tide}),seconds=(tide===3?2:3)-(vow==="mira"?.4:0);
 assert.equal(w.pulseDelay63(),seconds);
 assert.equal(w.broochEffect63(),"Pulso a cada "+String(seconds).replace(".",",")+" s");
}
console.log("8 combinações de ganho, recarga compartilhada, retomada, 18 recusas e 4 tempos do Pulso OK");
for(const vow of ["mira","luna"]){
 const w=world({vow,harbor:true,coast:false,tide:2,gold:0,items:{"Pérola da maré":1}});
 Object.assign(w,{portTarget:()=>({npc:{id:"ines"}}),recordVisit:()=>1,say:x=>w.toast=x,grantXP:()=>{},weapons:[],armors:[],dmg:()=>0,itemIcon:()=>""});
 const porto=read("porto"),bag=read("inventario");
 vm.runInNewContext(read("hud71")+read("npc64")+porto.slice(porto.indexOf("function harborTalk"),porto.indexOf("let crab;"))+bag.slice(0,bag.indexOf("function sellOne")),w);
 w.harborTalk();const after=w.actions[0][1]();assert(!w.toast);after();w.actions[0][1]();
 assert.equal(w.p.gold,75);assert.equal(w.quantity("Broche de Âmbar"),1);
 const line=vow==="mira"?"Pulso a cada 1,6 s":"Pulso a cada 2 s";
 assert(w.toast.includes(line));assert(w.stock().includes(line));
}
console.log("Porto • dois juramentos, entrega única, aviso e mochila OK");
