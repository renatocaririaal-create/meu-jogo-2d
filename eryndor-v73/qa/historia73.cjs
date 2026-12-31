// Exercita o menu e os dois endereços reais. Isola NPC, prêmio e armazenamento.
const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
const read=n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8");
const elements={},buttons=[];
let writable=true,notices=0;
const c=vm.createContext({
  p:{vale:{zone:10},bruma:{}},crossing:false,room:0,ally:{},structuredClone,
  $:key=>elements[key]??={style:{},append:b=>buttons.push(b)},
  document:{createElement:()=>({isConnected:true})},paused:()=>!elements.modal.hidden,
  weapons:[],armors:[],prices:new Map(),relics:[],stampArt(){},save:()=>writable,
  atLibrary62:()=>true,postNear:()=>null,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
  memoria73:v=>"Memória "+v,max:()=>100,advanceValeDay:()=>c.p.vale.days++,
  premio73(v){if(c.podeSinal73(v,1)){c.p.sinal73=2;return ()=>notices++}}
});
vm.runInContext([read("interface-menus").split("let packTab")[0],
  ...["bruma","cora62","historia62","janelas73","historia73"].map(read)].join("\n"),c);
function show(fn){
  buttons.length=0;fn();assert.equal(elements.modal.hidden,false);
  return elements.card.innerHTML;
}
function press(name){
  const b=buttons.find(x=>x.textContent===name);assert(b,name);
  buttons.length=0;b.onclick();
}
const move=v=>Object.assign(c.p,{x:v===1?184:916,y:395});
const inn=v=>{move(v);const html=show(c.brumaTalk);assert(html.includes("Memória "+v));return html};
for(const oath of [1,2]){
  const from=3-oath,sol=from===2,to=sol?"Cedro":"Sol",start=sol?"Sol":"Cedro";
  const right=sol?"Chaminé":"Pinheiros",wrong=sol?"Pinheiros":"Chaminé";
  c.p={vale:{zone:4,days:5},bruma:{wins:7,oath},star62:1,sinal73:0,hp:2};
  inn(from);press("Amanhecer");assert.equal(c.p.hp,100);assert.equal(c.p.vale.days,6);
  c.p.star62=2;
  assert(show(c.libraryStar62).includes("pousada de "+start));
  assert(inn(oath).includes("pousada de "+start));press("Voltar");
  inn(from);
  const before=JSON.stringify(c.p);
  for(let i=0;i<2;i++){
    press(wrong);assert.match(elements.card.innerHTML,sol?/fumaça/:/árvores/);
    assert.equal(JSON.stringify(c.p),before);press("Tentar de novo");
  }
  move(oath);press(right);assert.equal(c.p.sinal73,0);
  inn(from);writable=false;press(right);assert.equal(JSON.stringify(c.p),before);
  writable=true;inn(from);press(right);assert.equal(c.p.sinal73,1);
  assert(elements.card.innerHTML.includes("pousada de "+to));
  c.p=JSON.parse(JSON.stringify(c.p));
  assert(show(c.libraryStar62).includes("pousada de "+to));
  assert(inn(from).includes("pousada de "+to));press("Amanhecer");assert.equal(c.p.vale.days,7);
  const count=notices;
  inn(oath);writable=false;press("Transmitir sinal");assert.equal(c.p.sinal73,1);assert.equal(notices,count);
  writable=true;assert.match(inn(oath),/quatro piscadas/i);press("Transmitir sinal");
  assert.equal(c.p.sinal73,2);assert.equal(notices,count+1);
  assert.match(show(c.libraryStar62),/duas janelas no atlas/);
  for(const v of [1,2]){
    assert.match(inn(v),/\+20% de XP base/);
    assert.deepEqual(buttons.map(b=>b.textContent),["Amanhecer","Voltar"]);
  }
}
console.log("As duas janelas • duas rotas, erros, distância, descanso, gravação, recarga e epílogo OK");
