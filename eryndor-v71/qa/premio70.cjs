const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const source=["enseada","boia70","porto","economia","inventario","premio70"].map(f=>fs.readFileSync("src/"+f+".js","utf8")).join("\n");
const M=Number.MAX_SAFE_INTEGER;
function world(extra={}){
  const p={buoy70:1,tide:2,x:485,y:339,coast:true,harbor:false,gold:5,pots:3,hp:35,lv:1,xp:0,items:{},...extra};
  const w={p,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),max:()=>100,atWreck58:()=>false,
    say(){},broochEffect63(){},recordVisit(){},inesWatch64:()=>"",dialog:(a,b,opts)=>w.receive=opts[0][1]};
  vm.runInNewContext(source,w);
  return w;
}
let denied=0;
function unchanged(w,act){
  const before=structuredClone(w.p);
  act();assert.deepEqual(w.p,before);denied++;
}
for(const tide of [2,3])for(const n of [2,3]){
  const w=world({tide,gold:M-60,pots:M-2});
  assert.equal(w.claimBuoy70(n),true);
  assert.deepEqual([w.p.buoy70,w.p.gold,w.p.pots,w.p.hp],n===2?[2,M-60,M,100]:[3,M,M-2,35]);
  for(const k of [2,3])unchanged(w,()=>assert.equal(w.claimBuoy70(k),false));
}
function reject(n,extra,life=100){
  const w=world(extra);w.max=()=>life;
  unchanged(w,()=>assert.equal(w.claimBuoy70(n),false));
}
for(const n of [1,0,4,"2",null,2.1,NaN])reject(n,{});
for(const n of [2,3]){
  for(const bad of [{tide:1},{tide:4},{tide:"2"},{buoy70:0},{buoy70:"1"},{coast:false},{harbor:true},{x:536}])reject(n,bad);
  for(const v of [M,-1,0.5,NaN,Infinity,"1",null])reject(n,{[n===2?"pots":"gold"]:v});
}
for(const v of [NaN,-1,101,Infinity])reject(2,{hp:v});
for(const v of [NaN,0,-1,Infinity])reject(2,{},v);
function pearl(){
  const w=world({x:151,y:342,coast:false,harbor:true,gold:M-75,items:{"Pérola da maré":1}});
  w.harborTalk();return w;
}
const w=pearl();w.receive();
assert.deepEqual([w.p.gold,w.p.tide,w.p.xp,w.p.items],[M,3,45,{"Broche de Âmbar":1}]);
unchanged(w,w.receive);
for(const bad of [{x:199},{harbor:null},{coast:true},{harbor:false},{tide:1},{items:{}},{items:{"Pérola da maré":2}},{items:{"Pérola da maré":1,"Broche de Âmbar":1}},...[M-74,-1,NaN,null,0.1,"1"].map(gold=>({gold}))]){
  const u=pearl();Object.assign(u.p,bad);unchanged(u,u.receive);
}
console.log("OK • 4 escolhas, 1 entrega e "+denied+" recusas sem alteração");

// Exercita o clique, a gravação e a leitura reais com armazenamento em memória.
const read70=f=>fs.readFileSync("src/"+f+".js","utf8");
const scripts70=[read70("estado"),read70("ponte63"),source,read70("historia70"),read70("interface-menus").split("let packTab")[0]].join("\n");
function resume70(store){
  let buttons=[];
  const nodes={modal:{hidden:true},toast:{messages:[],set textContent(s){this.messages.push(s)},insertAdjacentHTML(){}},knob:{style:{}},
    card:{set innerHTML(html){buttons.forEach(b=>b.isConnected=false);buttons=[]},append(b){buttons.push(b)}}};
  const ctx=vm.createContext({localStorage:store,structuredClone,enemies:[],room:null,
    $:id=>nodes[id],document:{createElement:()=>({isConnected:true})},stampArt(){},itemIcon:()=>"",
    atWreck58:()=>false,recordVisit(){},inesWatch64:()=>"",broochEffect63:()=>""});
  const run=s=>vm.runInContext(s,ctx);
  run(scripts70);
  return {run,state:()=>structuredClone(run("p")),toast:nodes.toast,labels:()=>buttons.map(b=>b.textContent),
    pick(prefix){const b=buttons.find(b=>b.textContent.startsWith(prefix));assert(b,prefix);return b.onclick}};
}
for(const n of [2,3,"Inês"]){
  const ines=n==="Inês",name=n===2?"Salvamento":"Frete";
  const initial={...world().p,aidLeft:0,rest63:[],vale:{zone:0},items:{"Pérola da maré":1,"Gel de slime":4},
    ...(ines?{coast:false,harbor:true,x:151,y:342}:{})};
  let raw=JSON.stringify(initial),fail=false,attempts=0;
  const store={getItem:k=>k==="elden71"?raw:null,setItem(k,v){
    assert.equal(k,"elden71");attempts++;if(fail)throw Error("Quota excedida");raw=v;
  }};
  const open=ines?"harborTalk()":"bellStory70()";
  function prepare(a){
    a.run(open);
    if(!ines)a.pick(name)();
    return a.pick(ines?"Receber":"Confirmar "+name);
  }
  const a=resume70(store),click=prepare(a),before=a.state(),disk=raw,start=attempts;
  fail=true;click();click();
  assert.equal(attempts,start+1);assert.equal(raw,disk);assert.deepEqual(a.state(),before);
  assert.deepEqual(a.toast.messages,["Ação cancelada • Falha ao salvar"]);
  fail=false;
  const b=resume70(store);assert.deepEqual(b.state(),before);
  const retry=prepare(b),count=attempts;
  retry();retry();
  if(ines)assert.match(b.toast.messages.at(-1),/Broche de Âmbar/);
  assert.equal(attempts,count+1);
  const expected={...before,aidLeft:0,rest63:[],...(ines?
    {gold:80,tide:3,xp:45,items:{"Gel de slime":4,"Broche de Âmbar":1}}:
    n===2?{buoy70:2,hp:100,pots:5}:{buoy70:3,gold:65})};
  assert.deepEqual(JSON.parse(raw),expected);
  const c=resume70(store);c.run(open);
  assert.deepEqual(c.labels(),["Voltar"]);
  assert.deepEqual(c.state(),expected);
  assert.equal(attempts,count+1);
}
console.log("Dina e Inês • 3 falhas revertidas, recarga, clique duplo e pagamento único OK");
