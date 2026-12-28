// Exercita os botões reais de dialog, com DOM mínimo e gravação simulada.
const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=name=>fs.readFileSync(path.join(__dirname,"../src",name+".js"),"utf8");
const elements={},buttons=[];
let writable=true,sounds=0;
const ctx=vm.createContext({
  p:{vale:{zone:8},x:997,y:426,bell61:0,cargo61:"",ridge:{wins:0,ore:0,fish:0,smith:0}},
  $:key=>elements[key]??={style:{},append:b=>buttons.push(b)},
  document:{createElement:()=>({isConnected:true})},structuredClone,
  weapons:[],armors:[],prices:new Map(),relics:[],stampArt(){},paused:()=>!elements.modal.hidden,
  save:()=>writable,bellSound61:()=>sounds++,room:0,ally:{}
});
vm.runInContext([read("interface-menus").split("let packTab")[0],read("travessia61"),read("historia61"),read("carga61")].join("\n"),ctx);
function show(name,labels=[]){
  buttons.length=0;
  ctx[name]();
  assert.deepEqual(buttons.map(b=>b.textContent),[...labels,"Voltar"]);
  assert.doesNotMatch(elements.card.innerHTML,/undefined|NaN/);
  return elements.card.innerHTML;
}
const ring=()=>show("bellTalk61",["Tocar sino"]);
assert.match(show("passNotice61"),/sul/);
assert.match(show("bellTalk61"),/marca/);
ctx.bellDodge61();
ring();ctx.p.x+=44;buttons[0].onclick();
assert.equal(ctx.p.bell61,1);
ctx.p.x-=44;writable=false;ring();buttons[0].onclick();
assert.equal(ctx.p.bell61,1);assert.equal(sounds,0);
writable=true;ring();buttons[0].onclick();buttons[0].onclick();
assert.equal(ctx.p.bell61,2);assert.equal(sounds,1);
assert.match(show("bellTalk61"),/oeste/);
assert.match(show("passNotice61"),/Aldeia/);
Object.assign(ctx.p,{x:523,y:317});
const ready=structuredClone(ctx.p);
const choose=()=>show("villageBell61",["Receber minério","Receber peixe"]);
writable=false;choose();buttons[0].onclick();writable=true;
assert.deepEqual(ctx.p,ready);
choose();ctx.p.vale.zone=7;buttons[1].onclick();ctx.p.vale.zone=8;
assert.deepEqual(ctx.p,ready);
for(const [index,item,memory] of [[0,"ore",/sopa/],[1,"fish",/eixo/]]){
  ctx.p=structuredClone(ready);
  ctx.p.ridge.smith=index*3;
  assert.match(choose(),index?/máximo/:/\+4 de ataque/);
  buttons[2].onclick();
  assert.equal(ctx.p.bell61,2);
  choose();buttons[index].onclick();
  assert.equal(ctx.p.bell61,3);assert.equal(ctx.p.cargo61,item);
  assert.equal(ctx.p.ridge[item],2);
  ctx.p=JSON.parse(JSON.stringify(ctx.p));
  assert.match(show("villageBell61"),memory);
  assert.match(show("passNotice61"),memory);
  Object.assign(ctx.p,{x:997,y:426});
  assert.match(show("bellTalk61"),memory);
}
ctx.p.cargo61="";
assert.match(show("bellTalk61"),/repartida/);
console.log("História 61 • marco, toque, falha, retorno, escolha e duas memórias OK");
