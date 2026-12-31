const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8");
let buttons=[],ok=true;
const ui={card:{set innerHTML(v){this.html=v;buttons=[]},append:b=>buttons.push(b)},modal:{hidden:true},knob:{style:{}},toast:{}};
const c=vm.createContext({
  p:{vale:{zone:8},ridge:{west:1,east:2,matron:true,fish:4},nest68:0,x:355,y:602},
  dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),structuredClone,
  document:{createElement:()=>({isConnected:true})},$:id=>ui[id],paused:()=>!ui.modal.hidden,
  save:()=>ok,room:0,ally:{},prices:new Map(),relics:[],weapons:[],armors:[],stampArt(){}
});
vm.runInContext([read("interface-menus").split("let packTab")[0],...["fios","historia68","ninho68","premio68"].map(read)].join("\n"),c);
const click=name=>buttons.find(b=>b.textContent===name).onclick();
const hint=re=>assert.match(ui.card.html,re);
const bag=()=>{Object.assign(c.p,{x:650,y:257});c.p.vale.zone=9;c.silkTalk(c.silkNear())};
const nest=()=>{Object.assign(c.p,{x:355,y:602});c.p.vale.zone=8;c.nestTalk68()};
const phase=(n,fish=4)=>{assert.equal(c.p.nest68,n);assert.equal(c.p.ridge.fish,fish)};
nest();hint(/Fenda na rocha/);click("Voltar");phase(0);
bag();click("Dividir o antídoto");hint(/Bolsa de Íris/);click("Voltar");
nest();hint(/casulo/);click("Voltar");
bag();hint(/nordeste/);click("Voltar");phase(0);
bag();c.p.x+=48;click("Levar os ovos");phase(0);
bag();ok=false;click("Levar os ovos");phase(0);assert(ui.modal.hidden);
bag();ok=true;click("Levar os ovos");phase(1);hint(/nordeste/);click("Voltar");
bag();hint(/já estão/);assert.equal(buttons.length,1);click("Voltar");
nest();click("Voltar");phase(1);
nest();c.p.x+=48;click("Devolver os ovos");phase(1);
nest();c.p.ridge.fish=Number.MAX_SAFE_INTEGER;click("Devolver os ovos");phase(1,Number.MAX_SAFE_INTEGER);assert.match(ui.toast.textContent,/estoque/);c.p.ridge.fish=4;
nest();ok=false;click("Devolver os ovos");phase(1);assert(ui.modal.hidden);
nest();ok=true;click("Devolver os ovos");phase(2,6);hint(/2 peixes.*1 minério/);click("Voltar");
nest();hint(/minério/);assert.equal(buttons.length,1);click("Voltar");
bag();hint(/bordou/);assert.equal(buttons.length,1);click("Voltar");phase(2,6);
console.log("Íris OK • resgate, pistas, Voltar, limite de 48, reversões, entrega e revisitas");
