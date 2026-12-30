const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const p={x:550,y:330,hp:100,lv:2,vale:{zone:4,days:3},star62:0};
let menu;
const c={p,t:1,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),max:()=>100,roadMap(){},
  dialog:(title,html,actions,back)=>menu={title,html,actions,back}};
vm.runInNewContext(["sentinelas","duelo62","observatorio62","bruma","hud62"].map(n=>fs.readFileSync("src/"+n+".js","utf8")).join("\n"),c);
const b=p.bruma;
function check(x,y,re){
  Object.assign(p,{x,y});
  const label=c.brumaLabel();
  assert.match(label,re);
  assert.ok(label.split("</small>")[1].length<=21,label);
}
for(const [wins,x,name] of [[1,336,"Ari"],[2,764,"Zel"],[7,336,"Ari"]]){
  b.wins=wins;
  check(x,380,new RegExp(name));
}
b.lights=3;b.wins=3;
check(550,670,/Entre na câmara/);
p.vale.zone=5;
for(const echo of [false,true]){
  b.oath=echo?1:0;b.wins=echo?7:3;
  c.spawnBruma();
  const e=c.valeFoes[0];
  check(96,343,echo?/Eco de Vésper/:/Vésper/);
  Object.assign(e,{wind:.4,line:true,tx:600,ty:340});
  check(600,340,/Faixa/);
  check(600,368,/fora/);
  Object.assign(e,{line:false,radius:48,repeat62:echo});
  check(600,368,echo?/2º círculo/:/Saia/);
  check(648,340,/fora/);
  e.wind=0;e.openUntil=2;check(600,340,/45%/);
  e.openUntil=0;p.hp=20;check(600,340,/ponte/);p.hp=100;
}
b.lastDuel=3;b.oath=0;c.spawnBruma();
check(800,343,/Astrolábio ←/);check(690,343,/Retire/);
p.star62=1;check(690,343,/Saída/);
Object.assign(b,{spare:{tier:1,power:10},seal:{tier:0,power:8}});
c.brumaMenu();
assert.deepEqual(Array.from(menu.actions,a=>a[0]),["Mapa das estradas","Sair da câmara","Equipar reserva (+2)","Guia de Bruma"]);
assert.equal(menu.actions[1][1](),c.leaveSky62);
menu.actions[2][1]()();assert.equal(b.seal.power,10);
menu.actions[3][1]();assert.match(menu.html,/45%/);menu.back();assert.match(menu.html,/Broche/);
p.vale.zone=4;
check(550,286,/Guilda ↓/);check(550,322,/juramento/);
for(const oath of [1,2]){
  b.oath=oath;check(550,322,/Castelo ↑/);check(550,286,/Entre no castelo/);
  c.brumaMenu();assert.match(menu.html,/Biblioteca/);
}
p.star62=2;check(550,300,/paz/);p.vale.days++;check(550,680,/Inicie o duelo/);
p.vale.zone=5; b.lastDuel=p.vale.days; c.spawnBruma(); check(690,343,/LENTE MONTADA/);
console.log("OK • vigílias, marcas, brecha, retirada, guia, selos, lente e juramentos");
