const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const p={vale:{zone:0},bell61:0,nest68:0,lv:1};
const c=vm.createContext({p,valeFoes:[],dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
  dialog:(title,body)=>c.body=body,talents(){},spiderSound68(){}});
const run=s=>vm.runInContext(s,c);
run(["serra","fios","hud61","hud62","travessia61","luta68","ninho68","hud68"]
  .map(n=>fs.readFileSync("src/"+n+".js","utf8")).join("\n"));
const at=(x,y)=>Object.assign(p,{x,y});
let checks=0;
function check(re){
  const label=c.ridgeLabel().split("</small>").pop();
  assert.match(label,re);assert(label.length<=22,label);checks++;
}
for(const zone of [8,9]){
  p.vale.zone=zone;
  const e=c.ridgeFoe(3,500,350);
  Object.assign(e,{matron:zone===9,wait:0});c.valeFoes=[e];
  run("venom=1.4");at(500,350);
  c.spiderAim68(e,0,.01);check(/Teia/);
  p.x+=34;check(/fora/);p.x-=34;
  c.spiderAim68(e,0,.01);
  if(zone===9){
    p.x+=39.99;check(/Centro seguro/);
    p.x=540;check(/Anel.*centro/);
    p.x=607.99;check(/Anel.*saia/);
  }else{p.x+=49.99;check(/Mordida/)}
  p.x=e.x+e.radius;check(/fora/);
  e.wind=0;e.stun=1;check(/ataque/);e.stun=0;check(/Veneno · 2 s/);
  run("web=1");check(/pulso/);run("web=venom=0");
}
c.valeFoes=[];p.ridge.matron=true;check(/Prisma/);
p.ridge.silk=true;at(602,257);check(/Bolsa de Íris →/);
p.x++;check(/Abra a Bolsa de Íris/);
p.nest68=1;check(/Baú/);p.ridge.chest=true;check(/Saída/);
p.vale.zone=8;at(239,672);check(/Ninho de seda →/);
at(355,650);check(/Ninho de seda ↑/);p.y--;check(/Devolva os ovos/);
p.ridge.raid=true;check(/Defenda/);p.ridge.raid=false;
p.bell61=1;at(997,426);check(/Toque o sino/);
p.bell61=2;at(523,317);check(/Escolha a carga/);
c.workshop();assert.doesNotMatch(c.body,/\+1 minério/);
p.bell61=0;p.nest68=2;check(/Ponte/);
c.workshop();assert.match(c.body,/\+1 minério por coleta para sempre/);
p.nest68=0;at(196,692);check(/Entre na gruta/);
console.log(checks,"avisos e rotas, oficina antes e depois da entrega");
