const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm');
const p={vale:{zone:7},post59:0,x:240,y:590};
let message,prizes=0,paid=false;
const api={p,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),courier59:()=>({x:240,y:590}),courierLine59:()=>"Prefixo.",say(){},awardPost59(){if(!paid)return false;p.post59=3;prizes++;return true},dialog(name,text,actions=[]){message={name,text,actions:Object.fromEntries(actions)}}};
for(const file of ['postal','historia59'])vm.runInNewContext(fs.readFileSync('src/'+file+'.js','utf8'),api);
for(const first of [true,false]){
 p.post59=0;paid=false;
 api.postStory59();assert(message.text.includes("Prefixo."));
 const accept=message.actions["Aceitar entrega"];
 p.x=289;accept();assert.equal(p.post59,0);
 p.x=240;if(first)accept();assert.equal(p.post59,first?1:0);
 Object.assign(p,{x:795,y:290});p.vale.zone=6;
 api.bagStory59();
 assert(message.text.includes(first?"casa de duas chaminés":"correio de Dália"));const collect=message.actions["Recolher a bolsa"];
 p.x=838;collect();assert.equal(p.post59,first?1:0);
 p.x=795;collect();assert.equal(p.post59,2);
 Object.assign(p,{x:240,y:590});p.vale.zone=7;
 accept();assert.equal(p.post59,2);
 api.postStory59();const deliver=message.actions["Entregar a bolsa"];
 deliver();assert.equal(p.post59,2);
 paid=true;p.x=289;deliver();assert.equal(p.post59,2);
 p.x=240;deliver();deliver();assert.equal(p.post59,3);
 api.postStory59();assert.deepEqual(message.actions,{});assert(message.text.includes("espirais de fumaça"));
}
assert.equal(prizes,2);
console.log("OK • duas ordens de descoberta, distância, prêmio recusado e repetição");
