// Testa a interface de diálogo e as áreas reais com DOM e gravação simulados.
const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=name=>fs.readFileSync(path.join(__dirname,"../src",name+".js"),"utf8");
const elements={},buttons=[];
let writable=true;
const ctx=vm.createContext({
  p:{vale:{zone:10},x:340,y:320,star62:0,bruma:{wins:0,oath:0}},valeFoes:[],
  $:key=>elements[key]??={style:{},append:b=>buttons.push(b)},
  document:{createElement:()=>({isConnected:true})},structuredClone,
  weapons:[],armors:[],prices:new Map(),relics:[],stampArt(){},paused:()=>!elements.modal.hidden,
  save:()=>writable,room:0,ally:{},secretPath:()=>null,
});
vm.runInContext([read("interface-menus").split("let packTab")[0],...["serra","anais","cora62","lente62","observatorio62","historia62"].map(read)].join("\n"),ctx);
function show(name,labels=[]){
  buttons.length=0;
  ctx[name]();
  assert.deepEqual(buttons.map(b=>b.textContent),[...labels,"Voltar"]);
  assert.doesNotMatch(elements.card.innerHTML,/undefined|NaN/);
  return elements.card.innerHTML;
}
function press(i){
  buttons[i].onclick();
  assert.equal(elements.modal.hidden,true);
}
function locate(zone){
  ctx.p.vale.zone=zone;
  Object.assign(ctx.p,zone===5?{x:690,y:343}:{x:340,y:320});
}
const library=()=>show("libraryStar62"),take=()=>show("starTalk62",["Retirar lente"]);
show("libraryTalk",["Guarda da Coroa","O céu partido","Ler carta de Tova"]);
buttons[1].onclick();
assert.match(elements.card.innerHTML,/Vésper/);
ctx.p.bruma.wins=7;
assert.match(library(),/Astrolábio/);press(0);
locate(5);
take();press(1);assert.equal(ctx.p.star62,0);
take();ctx.valeFoes.push({});press(0);ctx.valeFoes.pop();assert.equal(ctx.p.star62,0);
writable=false;take();press(0);assert.equal(ctx.p.star62,0);
writable=true;take();press(0);press(0);assert.equal(ctx.p.star62,1);
assert.match(show("starTalk62"),/Guilda/);press(0);
ctx.p.bruma.oath=2;assert.match(show("starTalk62"),/Biblioteca/);press(0);
ctx.p.bruma.oath=0;
locate(10);
assert.match(library(),/Guilda/);press(0);
for(const [oath,luz,mapa] of [[1,"Cedro","Sol"],[2,"Sol","Cedro"]]){
  ctx.p.bruma.oath=oath;ctx.p.star62=1;
  const mount=()=>show("libraryStar62",["Montar a lente"]);
  assert.ok(mount().includes("mapa do céu para "+mapa));press(1);
  assert.equal(ctx.p.star62,1);
  mount();ctx.p.x=550;press(0);ctx.p.x=340;
  assert.equal(ctx.p.star62,1);
  mount();ctx.p.bruma.oath=0;press(0);ctx.p.bruma.oath=oath;
  assert.equal(ctx.p.star62,1);
  writable=false;mount();press(0);writable=true;
  assert.equal(ctx.p.star62,1);
  mount();press(0);press(0);
  ctx.p=JSON.parse(JSON.stringify(ctx.p));
  assert.equal(ctx.p.star62,2);assert.equal(ctx.p.bruma.oath,oath);
  const end=library();
  assert.ok(end.includes("resposta de "+mapa)&&end.includes("Farol em "+luz));
  assert.match(end,oath===1?/chaminé/:/pinheiros/);
  assert.match(end,/\+3 de dano no pulso/);press(0);
  locate(5);assert.match(show("starTalk62"),/carta/);press(0);locate(10);
}
console.log("O céu partido • pistas, coleta, retorno, falha ao salvar e duas cartas OK");
