const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8");
const p={bruma:{wins:7},time:20,x:600,y:300,star62:2};
let hands=[],names=[],reduced=false,depth=0,points=[],actors=[],body,buttons,panes=0;
const noop=()=>{},ctx={p,t:0,ink:"black",cream:"white",shade:"grey",wood:"brown",
  matchMedia:()=>({matches:reduced}),dialog:(_,s,b=[])=>{body=s;buttons=b},
  dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),hero:(x,y,c,h,walk)=>actors.push([x,y,walk]),
  g:{save(){depth++},restore(){assert(depth-->0)},translate(x,y){assert(Number.isFinite(x+y));points.push([x,y])}},
  tag:(x,y)=>names.push([x,y]),ellipse(x,y,w,h,c){if(c==="#ffc290")hands.push([x,y])},box(...args){if(args[4]==="#fffac0")panes++},glow:noop,
  shape(d){assert(!/NaN|undefined/.test(d))}};
vm.runInNewContext(read("npcs").split("function workShift")[1].split("const shifts")[0].replace(/^/,"function workShift")+
  ["npc69","cora62","sentinelas","npc73"].map(read).join("\n")+"\nthis.guards=posts",ctx);
for(const [star,wins,oath] of [[1,7,1],[2,3,2],[2,7,0]]){
  p.star62=star;Object.assign(p.bruma,{wins,oath});
  for(const a of ctx.guards){
    assert.equal(ctx.vigia73(a),"");
    assert.doesNotMatch(ctx.memoria73(a.bit),/carta|piscadas|chaminé|pinheiros/i);
  }
}
p.star62=2;p.bruma.wins=7;
for(const oath of [1,2]){
  p.bruma.oath=oath;
  const memories=[new Set(),new Set()],news=new Set();
  for(const stage of [0,1,2]){
    p.sinal73=stage;
    news.add(ctx.coraNews62());
    if(stage===1)assert(ctx.coraNews62().includes("pousada de "+(oath===1?"Cedro":"Sol")));
    if(!stage)assert.doesNotMatch(ctx.coraNews62(),/chaminé|pinheiros/i);
    for(const a of ctx.guards){
      const text=ctx.memoria73(a.bit);
      memories[a.bit-1].add(text);
      if(!stage)assert.doesNotMatch(text,/chaminé|pinheiros/i);
      if(stage===2)assert.match(text,a.bit===1?/pinheiros/:/chaminé/);
      for(let mask=0;mask<4;mask++){
        p.bruma.lights=mask;
        const prev=JSON.stringify(p);
        ctx.relayTalk(a);
        assert.equal(JSON.stringify(p),prev);
        if(!stage)assert.doesNotMatch(body,/chaminé|pinheiros/i);
        if(stage===2)assert.match(body,/quatro piscadas/i);
        if(mask===3)assert.match(body,/Broche das vigílias/);
        if(mask&a.bit)assert.equal(buttons.length,0);
        else{
          assert.equal(buttons[0][0],"Acender lampião");
          const action=buttons[0][1];action()();assert.equal(action(),undefined);
          assert.equal(p.bruma.lights,mask|a.bit);assert.equal(p.sinal73,stage);
        }
      }
    }
    panes=0;ctx.t=.5;ctx.drawVillage62();assert.equal(panes,stage===2?4:0);
  }
  for(const set of [...memories,news])assert.equal(set.size,3);
  for(const t of [.5,5.5]){
    ctx.t=t;hands=[];ctx.drawPosts();
    assert.deepEqual(hands.map(h=>h[1]),[1,2].map(id=>(id===oath)===(t<5)?-26:-16));
  }
  for(const id of [1,2])for(const fps of [20,60,144]){
    let count=0,last=false;
    for(let i=0;i<10*fps;i++){
      const lit=ctx.brilho73(id,i/fps)>.45;
      if(lit&&!last)count++;
      if(lit)assert.equal(i/fps<5,id===oath);
      last=lit;
    }
    assert.equal(count,4);
  }
}
console.log("OK • 48 conversas nos postos, dois juramentos, três etapas, quatro piscadas a 20/60/144 Hz");
const stops=new Set();
let moving=0;
for(let i=0;i<2400;i++){
  p.time=i/100;actors=[];hands=[];names=[];ctx.drawPosts();
  assert.equal(actors.length,2);
  assert.deepEqual(names,actors.map(([x,y])=>[x,y-47]));
  assert.equal(hands.length,actors[0][2]?0:2);
  if(actors[0][2])moving++;
  else stops.add(actors[0].slice(0,2).join(","));
  actors.forEach(([x,y],j)=>{p.x=x;p.y=y;assert.equal(ctx.postNear(),ctx.guards[j])});
}
assert(moving>0);assert.deepEqual([...stops],["345,376","361,383","369,373"]);
reduced=true;
for(const t of [0,1.5,6,9.9]){
  ctx.t=t;panes=0;ctx.drawVillage62();assert.equal(panes,8);
}
reduced=false;p.x=600;
const state=JSON.stringify(p);
let prev;
for(let i=240;i<480;i++){
  points=[];ctx.t=i/60;ctx.drawCora62();
  const [x,y]=points.at(-1);
  if(prev)assert(Math.hypot(x-prev[0],y-prev[1])<1,"salto da pena em "+ctx.t);
  prev=[x,y];
}
assert.equal(depth,0);assert.equal(JSON.stringify(p),state);
console.log("OK • alcance em 2400 horários, movimento reduzido, traçado de Cora e equilíbrio do canvas");

let maxStep=0;
for(const stage of [1,2])for(const fps of [20,60,144]){
  p.sinal73=stage;
  let last;
  for(let i=4*fps;i<8*fps;i++){
    points=[];ctx.t=i/fps;ctx.drawCora62();
    const [x,y]=points.at(-1);
    if(last){
      const step=Math.hypot(x-last[0],y-last[1]);
      assert(step<1);
      if(fps===60)maxStep=Math.max(maxStep,step);
    }
    if(i%fps===fps/2)assert.deepEqual([x,y],[[-12,4],[-6,-4],[4,2],[12,-5]][Math.floor(ctx.t)-4]);
    last=[x,y];
  }
}
assert.equal(depth,0);
console.log("OK • pena nas quatro estrelas a 20/60/144 Hz, máximo em 60 Hz",maxStep.toFixed(3),"px, horários em trânsito",moving);
