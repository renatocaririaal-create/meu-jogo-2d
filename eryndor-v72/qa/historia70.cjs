const fs=require("fs"),vm=require("vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
for(const channel of [0,1,2,3])for(const tide of [2,3])
for(const [n,route,line,signal,other] of [[2,"Salvamento","chapéu","Três toques","padeiro"],[3,"Frete","padeiro","Um toque","chapéu"]]){
  let buttons=[],ok=true;
  const ui={modal:{},knob:{style:{}},toast:{},card:{append(b){buttons.push(b)},set innerHTML(v){this.html=v;buttons=[]}}};
  const c={p:{vale:{zone:0},pots:1,hp:3,gold:0,buoy70:0,channel,x:1005,y:306,harbor:true,tide:1},structuredClone,document:{createElement:()=>({isConnected:true})},
    $:id=>ui[id],weapons:[],armors:[],prices:new Map(),relics:[],room:null,ally:{},paused:()=>!ui.modal.hidden,
    stampArt(){},save:()=>ok,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),watches64:()=>"",
    max:()=>100};
  vm.createContext(c);
  vm.runInContext(read("interface-menus").split("let packTab")[0]+read("enseada")+read("boia70")+read("premio70")+read("npc70")+read("historia70")+read("porto"),c);
  const click=s=>{const b=buttons.find(b=>b.textContent.startsWith(s));assert(b,s);b.onclick()};
  c.foundBuoy70();assert.equal(buttons.length,0);
  c.p.tide=tide;assert.match(c.luzMemory70(),/nó azul/);
  c.harborTalk();assert.match(ui.card.html,/nó azul.*Dina.*vela vermelha.*Lúmen/);click("Voltar");assert.equal(c.p.buoy70,0);
  c.harborTalk();c.p.x+=40;click("Guardar boia");assert.equal(c.p.buoy70,0);c.p.x-=40;
  ok=false;c.harborTalk();click("Guardar boia");assert.equal(c.p.buoy70,0);assert.match(ui.toast.textContent,/Falha/);
  ok=true;c.harborTalk();click("Guardar boia");assert.equal(c.p.buoy70,1);assert.match(ui.toast.textContent,/Lúmen/);
  assert.match(ui.toast.textContent,channel===3?/barca/:/oeste/);
  assert.match(c.luzMemory70(),/Dina.*Lúmen/);
  assert(!c.nearBuoy70());assert.equal(c.bellActions70().length,0);
  Object.assign(c.p,{coast:true,harbor:false,x:442,y:341});
  c.dockTalk();click("Sino");assert.match(ui.card.html,/Três toques.*Um toque.*permanente/);
  click(n===2?"Frete":"Salvamento");click("Voltar");assert.equal(c.p.buoy70,1);
  click(route);assert(ui.card.html.includes(signal));assert(ui.card.html.includes(n===2?"2 poções e cura total":"60 moedas"));ok=false;click("Confirmar");assert.equal(c.p.buoy70,1);assert(ui.modal.hidden);assert.deepEqual([c.p.pots,c.p.hp,c.p.gold],[1,3,0]);
  ok=true;c.dockTalk();click("Sino");click(route);click("Confirmar");assert.equal(c.p.buoy70,n);
  assert(ui.card.html.includes(line));const diary=ui.card.html;
  assert(diary.includes(signal)&&!diary.includes(other));
  assert(c.dinaMemory70().includes(signal)&&c.dinaMemory70().includes(line));
  assert(c.luzMemory70().includes(n===2?"chapéu":"telhas"));
  assert.equal(c.p.channel,channel);assert.equal(c.p.tide,tide);
  click("Voltar");click("Sino");assert.equal(ui.card.html,diary);assert.equal(buttons.length,1);assert.deepEqual([c.p.pots,c.p.hp,c.p.gold],n===2?[3,100,0]:[1,3,60]);
}
console.log("OK • 16 cenários com pistas e memórias, coleta, duas rotas, cancelamentos, falhas de gravação e releitura");
