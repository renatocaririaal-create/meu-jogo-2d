const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const p={x:200,y:340,lv:1,vale:{zone:2}};
const c={p,t:1,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),
  weatherName:()=>"Sol",schoolHint:()=>"",windHint65:()=>"",fairGoal:()=>"Feira",
  sheltered60:()=>false,atArchive60:()=>false,crownReady:()=>false,crownId:()=>1,crownHint:()=>"Chefe"};
vm.runInNewContext(["vale","sentinelas","bruma","hud60","hud62","hud67","hud72"].map(n=>fs.readFileSync("src/"+n+".js","utf8")).join("\n")+"\nthis.foes=()=>valeFoes",c);
const check=re=>assert.match(c.valeLabel(),re);
for(const [zone,id] of [[2,0],[3,2],[4,0],[4,2]]){
  p.vale.zone=zone;zone===4?c.spawnBruma():c.resetVault();
  const e=c.foes().find(f=>f.id===id);
  Object.assign(e,{wind:.6,tx:e.x,ty:e.y,radius:id?35:27,core:id?14:0});
  p.y=e.y;p.x=e.x-14;check(id?/Entre no centro/:/Mira adiante.*Mude de rumo/);
  console.log(zone,c.valeLabel());
  p.x=e.x+13.99;check(id?/Centro seguro/:/Mira adiante.*Mude de rumo/);
  p.x=e.x+e.radius;check(/Fique fora/);
  if(zone===4){p.y=402;check(/Sentinelas/);p.y=e.y}
  e.wind=0;e.openUntil=2;check(/45%/);
  if(zone===2){c.foes()[1].wind=.2;check(/Chefe/);c.sheltered60=()=>true;check(/Livro/);c.sheltered60=()=>false}
}
p.vale.zone=1;p.y=306;p.x=1470;
c.resident=i=>({x:i===3?1660:1160,y:306});c.valeTarget=()=>({i:3});
for(const wins of [0,1,4,10]){p.vale.victories=wins;check(/Rota e talentos/)}
p.vale.victories=5;check(/Ravi →/);p.x=1750;check(/Ravi ←/);p.x=1660;check(/Fale com Ravi/);
p.y=415;check(/Ravi ↑/);p.archive60=3;check(/Ravi ↑/);p.x=1160;check(/Sena/);
p.x=1880;check(/Feira/);p.x=1500;p.alloy67=true;check(/Sena/);
console.log("Ravi, Sena, Feira e retorno após a liga OK");
// O cabeçalho é gerado antes da criação dos botões.
const card={style:{}};c.$=()=>card;
vm.runInNewContext(fs.readFileSync("src/interface-menus.js","utf8").split("  for (let [label, cb]")[0]+"\n}",c);
for(const [zone,x,name] of [[1,1660,"SOLÁRIA"],[2,350,"CRIPTA DE GELO"],[3,510,"TEMPLO SOLAR"],[1,2600,"TRILHA DA LUA"]]){
  p.vale.zone=zone;p.x=x;c.dialog("Teste","");assert.ok(card.innerHTML.includes(name),card.innerHTML);
}
console.log("Cabeçalhos locais OK");
