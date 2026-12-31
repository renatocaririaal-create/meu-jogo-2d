const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const src=name=>fs.readFileSync("src/"+name+".js","utf8");
const code=["sino","fita","historia63","premio63"].map(src).join("\n");
function scene(p){
  const c={p,dialog:(name,msg,opts)=>{c.out={name,msg,opts}},atKnot63:()=>true,room:null,
    atGate:()=>false,dist:()=>0,quest:()=>"Volte até Mira",say:()=>{},icon:()=>"",eveHint:()=>""};
  vm.runInNewContext(code,c);
  return c;
}
for(const n of [1,2]){
  const p={echo:true,q:3,party:true,knot63:0,ribbon:0,items:{},vale:{zone:0}};
  const c=scene(p);
  c.knotTalk63();
  assert.equal(p.knot63,0);
  const choice=c.out.opts[n-1][1];
  const reply=choice();
  assert.equal(p.knot63,n);
  assert.equal(c.out.opts.length,2);
  assert.equal(p.tactic,n===1?0:2);
  reply();
  assert.equal(c.out.opts[0][0],"Continuar");
  assert.match(c.out.msg,/Mira/);
  assert.equal(choice(),undefined);
  for(const vow of ["luna","mira"]){
    const d=scene({...p,q:4,ribbon:3,vow,items:{}});
    d.ribbonTalk();
    assert.match(d.out.msg,n===1?/uma puxada/:/corrimão/);
    assert.match(d.out.msg,vow==="luna"?/cura 6/:/dano de pulso/);
    d.out.opts[0][1]();
    assert.equal(d.p.items["Laço de Nilo"],1);
    assert.equal(d.p.knot63,n);
  }
}
for(const ribbon of [0,1,2,3,4]){
  const c=scene({echo:true,party:true,q:4,vow:"mira",ribbon,items:{}});
  if(ribbon===0)assert.match(c.knotHint63(),/Chamar Luna/);
  if(ribbon===3)assert.match(c.knotHint63(),/Entregar a fita/);
  c.p.party=false;
  assert.match(c.knotHint63(),/Convide Luna/);
  c.p.party=true;
  if(ribbon!==0&&ribbon!==3){
    c.knotTalk63();
    c.out.opts[1][1]()();
    assert.equal(c.p.ribbon,ribbon);
    assert.match(c.out.msg,/Barreira/);
  }
}
console.log("OK • dois nós, confirmação após gravação simulada, quatro desfechos de Nilo e pistas nas cinco etapas");
