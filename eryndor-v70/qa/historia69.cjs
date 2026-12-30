const fs=require("fs"),vm=require("vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
for(const [n,name,phrase] of [[2,"Gume","machado"],[3,"Égide","luvas"]]){
  let buttons=[],ok=true;
  const ui={modal:{},knob:{style:{}},toast:{},card:{append(b){buttons.push(b)},set innerHTML(v){this.html=v;buttons=[]}}};
  const c={p:{vale:{zone:10},drill69:0},structuredClone,document:{createElement:()=>({isConnected:true})},
    $:id=>ui[id],weapons:[],armors:[],prices:new Map(),relics:[],room:null,ally:{},paused:()=>!ui.modal.hidden,
    stampArt(){},save:()=>ok,secretPath:()=>"",coraNews62:()=>"",ridgeNear:()=>"Biblioteca",
    claim69(i){if(c.p.drill69!==1)return false;c.p.drill69=i;return true}};
  vm.createContext(c);
  vm.runInContext(read("interface-menus").split("let packTab")[0]+read("observatorio62")+read("anais")+read("historia69")+read("coroa69"),c);
  const click=s=>{const b=buttons.find(b=>b.textContent.startsWith(s));assert(b,s);b.onclick()};
  c.libraryTalk();click("Guarda");assert.match(ui.card.html,/Arsenal/);click("Voltar");
  c.finishDrill69();assert.match(ui.card.html,/Biblioteca/);
  c.libraryTalk();click("Guarda");click(name);click("Voltar");assert.equal(c.p.drill69,1);
  click(name);ok=false;click("Confirmar");assert.equal(c.p.drill69,1);assert(ui.modal.hidden);
  ok=true;c.libraryTalk();click("Guarda");click(name);click("Confirmar");assert.equal(c.p.drill69,n);
  assert(ui.card.html.includes(phrase));const letter=ui.card.html;
  click("Voltar");click("Guarda");assert.equal(ui.card.html,letter);assert.equal(buttons.length,1);
  c.finishDrill69();assert(ui.card.html.includes(name),"repetição deve reconhecer "+name);
}
console.log("OK • duas cartas, cancelamento, falha, releitura e repetição");
