const fs=require("fs"),vm=require("vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
const options=["Horta · +6 PV por poção","Vigia · −1 de dano recebido"];
for(const q of [3,4])for(const step of [0,1,2,3,4,5])for(const n of [2,3]){
  let buttons=[],ok=true;
  const ui={modal:{},knob:{style:{}},toast:{},card:{append(b){buttons.push(b)},set innerHTML(v){this.html=v;buttons=[]}}};
  const ada={id:"ada",x:478,y:322};
  const c={p:{q,vale:{zone:0},semente71:0,x:1154,y:285,hp:99,windowCase:step,visits:{ada:1}},structuredClone,
    document:{createElement:()=>({isConnected:true})},$:id=>ui[id],weapons:[],armors:[],prices:new Map(),relics:[],room:null,ally:{},paused:()=>!ui.modal.hidden,
    stampArt(){},save:()=>ok,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),max:()=>100,windHeal65:()=>0};
  vm.createContext(c);
  vm.runInContext(read("interface-menus").split("let packTab")[0]+["semente71","premio71","npc71","historia71","janela"].map(read).join("\n")+read("artes").match(/function guard71[^}]+}/)[0],c);
  const click=s=>{const b=buttons.find(b=>b.textContent===s);assert(b,s);b.onclick()};
  const verify=state=>{
    assert.equal(c.p.semente71,state);
    assert.equal(c.p.windowCase,step);
    assert.equal(c.potionPower(),50+(step===5?10:0)+(state===2?6:0));
    assert.equal(c.guard71(8),state===3?7:8);
    assert.equal(c.guard71(1),1);
  };
  c.trunkTalk71();assert.match(ui.card.html,/Ada.*guilda/);click("Voltar");verify(0);
  c.trunkTalk71();c.p.x+=26;click("Guardar semente");verify(0);c.p.x-=26;
  ok=false;c.trunkTalk71();click("Guardar semente");verify(0);
  ok=true;c.trunkTalk71();click("Guardar semente");verify(1);
  assert.match(ui.toast.textContent,/Ada/);assert(!c.nearSeed71());
  c.near=ada;Object.assign(c.p,{x:478,y:322});
  function show(){
    c.windowTalk(ada);
    if(step===3)assert(buttons.some(b=>b.textContent==="Resolver a janela"));
    if(!step)assert(buttons.some(b=>b.textContent==="Investigar a janela"));
    click("Mostrar semente");assert.match(ui.card.html,/mordida.*seiva.*ponte.*permanente/);
  }
  const confirm="Confirmar "+(n===2?"Horta":"Vigia");
  show();click(options[3-n]);click("Voltar");verify(1);
  click(options[n-2]);c.p.x+=43;click(confirm);verify(1);c.p.x-=43;
  show();click(options[n-2]);ok=false;click(confirm);verify(1);assert.match(ui.toast.textContent,/Falha/);
  ok=true;show();click(options[n-2]);
  const effect=n===2?/6 PV.*vida máxima/:/1 PV a menos.*mínimo de 1/;
  assert.match(ui.card.html,n===2?/sem o aviso/:/sem a seiva/);
  assert.match(ui.card.html,effect);assert.match(ui.card.html,/Não dá para replantar/);
  click(confirm);verify(n);
  assert.match(ui.card.html,effect);
  assert.match(ui.card.html,n===2?/dois frascos/:/dentada fica na madeira/);
  assert.match(ui.card.html,/Duas batidas/);click("Continuar");
  assert(!c.grant71(5-n));verify(n);
}
console.log("OK • 24 cenários, duas escolhas, seis etapas da janela, dois estados da missão, distância, cancelamento, falha de gravação e benefícios");
