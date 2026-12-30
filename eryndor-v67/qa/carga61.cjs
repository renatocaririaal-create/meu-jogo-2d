const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const read=name=>fs.readFileSync(__dirname+"/../src/"+name+".js","utf8");
function part(file,start,end){
  const s=read(file);
  assert(s.includes(start)&&s.includes(end));
  return s.slice(s.indexOf(start),s.indexOf(end,s.indexOf(start)));
}
const events=[],buttons=[],modal={},card={append:el=>buttons.push(el)};
let writable=true;
const env={
  structuredClone,room:0,ally:{},weapons:[],armors:[],resetInput(){},stampArt(){},
  $:id=>id==="modal"?modal:card,paused:()=>!modal.hidden,
  document:{createElement:()=>({isConnected:true})},
  save(){events.push("save");return writable},say:s=>events.push(s),
  dist:(p,q)=>Math.hypot(p.x-q.x,p.y-q.y),talents(){},ridgeGuide(){}
};
vm.runInNewContext([read("historia61"),read("carga61"),read("economia58"),read("travessia61"),
  part("interface-menus","function dialog(","let packTab"),
  part("serra","function workshop()","function ridgeNear()")].join("\n"),env);
const reset=(bench=false)=>{
  events.length=buttons.length=0;writable=true;
  return env.p={vale:{zone:8},x:bench?634:523,y:bench?418:317,pots:0,
    bell61:2,cargo61:"",ridge:{ore:4,fish:4,smith:2,miner:0,angler:0}};
};
const max=Number.MAX_SAFE_INTEGER;
for(const kind of ["ore","fish"]){
  const p=reset();
  env.villageBell61();
  const button=buttons[kind==="ore"?0:1];button.onclick();button.onclick();
  assert.deepEqual([p.ridge[kind],p.bell61,p.cargo61],[6,3,kind]);
  assert.equal(events[0],"save");assert.equal(events.length,2);
  const snapshot=structuredClone(p);
  env.claimCargo61("ore");env.claimCargo61("fish");assert.deepEqual(p,snapshot);
  for(const count of [-1,0.5,"2",NaN,Infinity,max-1,max]){
    const p=reset();p.ridge[kind]=count;
    const before=structuredClone(p);env.claimCargo61(kind);assert.deepEqual(p,before);
  }
  reset().ridge[kind]=max-2;env.claimCargo61(kind);assert.equal(env.p.ridge[kind],max);
}
for(const [k,changes] of [["gold",{}],["__proto__",{}],["ore",{x:578}],["fish",{vale:{zone:7}}],
    ...[0,1,3,"2"].map(bell61=>["ore",{bell61}])]){
  Object.assign(reset(),changes);
  const before=structuredClone(env.p);env.claimCargo61(k);assert.deepEqual(env.p,before);
}
const action=prefix=>buttons.find(b=>b.textContent.startsWith(prefix));
for(const [prefix,kind] of [["Preparar","fish"],["Forjar","ore"]]){
  const p=reset(true);env.workshop();const button=action(prefix);
  button.onclick();button.onclick();
  assert.equal(p.ridge[kind],2);
  assert.deepEqual([p.pots,p.ridge.smith],kind==="fish"?[1,2]:[0,3]);
  assert.equal(events[0],"save");assert.equal(events.length,2);
  for(const mutate of [p=>p.x=800,p=>p.vale.zone=7,
    ...[1,"2",2.5,Infinity,max+1].map(n=>p=>p.ridge[kind]=n),
    ...[-1,"0",0.5,NaN,max].map(n=>p=>kind==="ore"?p.ridge.smith=n:p.pots=n),
    p=>p.ridge=structuredClone(p.ridge)]){
    const p=reset(true);env.workshop();mutate(p);
    const before=structuredClone(p);action(prefix).onclick();assert.deepEqual(env.p,before);
  }
}
for(const recipe of ["Preparar","Forjar","ore","fish"]){
  const bench=recipe.length>4;
  const before=structuredClone(reset(bench));
  if(bench)env.workshop();
  else env.dialog("","",[[recipe,()=>env.claimCargo61(recipe)]]);
  writable=false;
  action(recipe).onclick();
  assert.deepEqual(env.p,before);
  assert.deepEqual(events,["save","Ação cancelada • Falha ao salvar"]);
}
const p=reset(true);p.pots=max;p.ridge.smith=3;env.workshop();
assert(!action("Forjar")&&!action("Preparar"));
console.log("OK • carga única, bancada, limites e reversão das quatro escolhas");
