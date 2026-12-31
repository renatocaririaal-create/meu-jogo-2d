const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const p={vale:{zone:0},bell61:0,lv:10},m={p,magic:0,t:1,dashTime:0,save:()=>true,
  say(){},ridgeSound61(){},dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
  silkLabel:()=>"Prisma",roadMap(){},dialog:(title,body)=>m.guide=body,
  connectBlade:()=>1,inArc:()=>true};
const read=name=>fs.readFileSync("src/"+name+".js","utf8");
vm.runInNewContext(["vale","serra","travessia61","hud61","observatorio62","combate69"].map(read).join("\n"),m);
const at=(x,y)=>Object.assign(p,{x,y});
function check(re){
  const text=m.valeLabel().split("</small>").pop();
  assert.match(text,re);assert(text.length<=22,text);
}
p.vale.zone=8;
const orc=m.ridgeFoe(4,1030,501);
m.orc=orc;vm.runInContext("valeFoes=[orc]",m);at(1030,501);orc.wait=0;m.ridgeAI(orc,.01);
check(/Martelo.*desvie/i);
p.y-=58;check(/fora da marca/);m.ridgeAI(orc,1.43);check(/Orc · ataque/);
assert.equal(p.bell61,1);orc.stun=0;
at(842,372);check(/Ponte ↓ · Sino/);
at(842,566);check(/Ponte ↑ · Sino/);
at(900,509);check(/Ponte → · Sino/);
at(997,470);check(/^Sino ↑/);
at(997,469);check(/^Toque o sino/);
p.bell61=2;check(/Ponte ← · Aldeia/);at(997,426);check(/Ponte ↓ · Aldeia/);
at(900,509);check(/Ponte ← · Aldeia/);
at(842,509);check(/^Aldeia ←/);
at(523,372);check(/^Aldeia ↑/);
at(523,371);check(/Escolha a carga/);
p.bell61=3;at(990,509);check(/Dragão/);
p.ridge.wins=32;check(/Castelo/);
p.ridge.raid=true;check(/Defenda/);
p.ridge.raid=false;p.ridge.wins=0;
p.bell61=0;at(523,317);check(/Ponte → · Orc/);
const bone=m.bone=m.ridgeFoe(2,737,540);
vm.runInContext("valeFoes=[bone,orc]",m);
at(737,540);bone.wait=.4;m.ridgeAI(bone,.02);check(/Escudo.*pulso/);
m.magic=1;check(/Escudo.*desvie/);
m.ridgeAI(bone,.4);check(/Saia da marca/);
m.magic=0;check(/pulso/);m.ridgeHit(true,83);check(/Guarda aberta/);
at(523,317);check(/Ponte/);
vm.runInContext("web=1",m);check(/teia/);
vm.runInContext("web=0;venom=2",m);check(/Veneno/);
p.vale.zone=9;check(/Prisma/);
p.vale.zone=10;check(/Trono/);
m.postHint59=()=>"Estradas";p.vale.zone=7;check(/Estradas/);
p.vale.zone=8;
for(const [stage,re] of [/vença o orc/,/Toque o sino/,/escolher a carga/,/Carga recebida/].entries()){
  p.bell61=stage;m.ridgeGuide();assert.match(m.guide,re);assert.match(m.guide,/pulso.*esqueleto/);
}
for(const x of [603,634,667]){
  for(let y=397;y<443;y++)assert(Math.abs(m.workerTagY61({x,y})-376)>=14);
}
assert.equal(m.workerTagY61({x:354,y:418}),375);
assert.equal(m.workerTagY61({x:196,y:692}),649);
console.log("OK combate, ponte, sino, retorno, regiões, guia e placas");
