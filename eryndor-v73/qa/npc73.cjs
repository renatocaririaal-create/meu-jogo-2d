const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync(__dirname+"/../src/"+n+".js","utf8");
const p={bruma:{wins:7},time:20,x:600,y:300,star62:2};
let reduced=false,depth=0,points=[],actors=[],body,buttons,panes=0;
const noop=()=>{},ctx={p,t:0,ink:"black",cream:"white",shade:"grey",wood:"brown",
  matchMedia:()=>({matches:reduced}),dialog:(_,s,b=[])=>{body=s;buttons=b},
  dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),hero:(x,y)=>actors.push([x,y]),
  g:{save(){depth++},restore(){assert(depth-->0)},translate(x,y){assert(Number.isFinite(x+y));points.push([x,y])}},
  tag:noop,ellipse:noop,box(...args){if(args[4]==="#fffac0")panes++},glow:noop,
  shape(d){assert(!/NaN|undefined/.test(d))}};
vm.runInNewContext(read("npcs").split("function workShift")[1].split("const shifts")[0].replace(/^/,"function workShift")+
  ["npc69","cora62","sentinelas","npc73"].map(read).join("\n")+"\nthis.guards=posts",ctx);
for(const oath of [1,2]){
  p.bruma.oath=oath;
  const memories=[new Set(),new Set()],news=new Set();
  for(const stage of [0,1,2]){
    p.sinal73=stage;
    news.add(ctx.coraNews62());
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
for(let i=0;i<2400;i++){
  p.time=i/100;actors=[];ctx.drawPosts();
  actors.forEach(([x,y],j)=>{p.x=x;p.y=y;assert.equal(ctx.postNear(),ctx.guards[j])});
}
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
