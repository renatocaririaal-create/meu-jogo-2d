const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
const c={fairEnemies:()=>[],p:{vale:{zone:1}},dialog:(n,s,a)=>{c.line=s;c.actions=a.map(x=>x[0])},tuned:()=>false};
vm.runInNewContext("function workShift"+read("npcs").split("function workShift")[1].split("const shifts=")[0]+
  ["herbario-npc","sena60","npc65","npc67","npc72","vale"].map(read).join("\n"),c);
let checked=0;
for(const i of [2,3]){
  const lines=new Set(),am=new Set(),pm=new Set();
  for(const stage of [0,1,2,3,4]){
    c.p.vale.victories=[0,1,4,5,5][stage];c.p.alloy67=stage===4;
    for(let min=0;min<1440;min++){
      c.p.time=min/60;
      const r=c.resident(i),d=Math.hypot(r.x-160-i*500,r.y-343);
      assert(d<70&&r.y>=294&&r.y<=409);
      if(r.walk)assert.equal(r.task,"A caminho");
      if(min===600)am.add(r.task);
      if(min===1080)pm.add(r.task);
      if(min===900){c.visitVale(r);lines.add(c.line)}
      checked++;
    }
  }
  for(const set of [am,pm,lines])assert.equal(set.size,5);
}
console.log(checked,"OK");
c.p.archive60=3;c.p.guide60=true;c.p.time=15;
assert.equal(c.resident(2).task,"Traçando a rota de resgate");
c.visitVale(c.resident(2));
assert(c.actions.includes("Rever mapas"));
assert.match(c.line,/sobrou sopa.*liga do eclipse/);
for(const i of [0,1]){
  const r={i,task:"Na feira"};
  assert.equal(c.eclipseResident67(r),r);assert.equal(c.eclipseMemory67(i),"");
}
for(const i of [2,3]){
  c.p.alloy67=false;c.p.vale.victories=10;
  assert.equal(c.eclipseMemory67(i),"");
  c.p.vale.victories=15;
  c.p.time=8;
  assert.equal(c.resident(i).task,i===2?"Conferindo a ronda":"Ajustando dois moldes");
  c.p.time=12.25;
  assert.equal(c.resident(i).task,i===2?"Conferindo as duas rotas":"Ajustando dois moldes");
  const before=c.resident(i);c.p.alloy67=true;
  assert.deepEqual({...c.resident(i),task:before.task},{...before});
}
console.log("Mapas, turnos, liga, chefes e vizinhos OK");
// A liga depende das criaturas, a escolha da chama depende dos chefes.
c.p.alloy67=false;c.p.vale.route=0;
for(const bits of [5,10,15]){
  c.p.vale.victories=bits;c.visitVale(c.resident(3));
  assert(c.actions.includes("A liga do eclipse"));
  const flame="Para escolher o destino da chama, vença os dois chefes.";
  assert.equal(c.line.includes(flame),bits===5);
  for(const choice of ["Nascentes • Sentinela","Forja • Oráculo"])
    assert.equal(c.actions.includes(choice),bits!==5);
}
console.log("Ravi OK • chama e liga independentes");
