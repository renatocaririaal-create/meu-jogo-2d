const vm=require("node:vm"),fs=require("fs"),assert=require("node:assert/strict");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
let depth=0,rings=[],trails=0;
const noop=()=>{},p={harbor:true,lens58:0};
const ctx={p,ink:"ink",cream:"cream",stillWater64:{matches:false},t:0,dist:(u,v)=>Math.hypot(u.x-v.x,u.y-v.y),
 g:{save(){depth++},restore(){assert(depth-->0)},scale:noop,rotate:noop,translate(x,y){if(x===1005||x===555)rings.push([x,y])}},
 shape(s){if(s.startsWith("M-6 -5"))trails++},box:noop,ellipse:noop,glow:noop};
vm.runInNewContext(read("mundo70")+read("boia70")+read("mare")+read("enseada").split("function channelNote")[0],ctx);
for(const tide of [0,1,2,3])for(const buoy70 of [undefined,0,1,2]){
  Object.assign(p,{tide,buoy70});rings=[];trails=0;
  ctx.drawBuoy70();ctx.drawLumen70();assert.equal(depth,0);
  const lost=tide>=2&&!buoy70;
  assert.deepEqual(rings,lost?[[1005,306]]:buoy70===2?[[555,247]]:[]);
  assert.equal(trails,lost?8:0);
}
p.tide=2;p.buoy70=0;let count=0;
for(p.y=288;p.y<=421;p.y++)for(p.x=45;p.x<=1060;p.x++){
  const inside=Math.hypot(p.x-1005,p.y-306)<40;
  assert.equal(ctx.nearBuoy70(),inside);if(!inside)continue;
  assert(!ctx.atWreck58());count++;
}
assert(count>3000);
Object.assign(p,{coast:true,harbor:false,x:442,y:341});
assert(vm.runInNewContext("jettyNear()",ctx));
console.log("OK 16 estados,",count,"posições sem conflito com o vidro, Dina acessível");
p.buoy70=2;ctx.t=Math.PI/4;
for(const [lightMode,matches,y] of [[false,false,248],[true,false,247],[false,true,247]]){
  p.lightMode=lightMode;ctx.stillWater64.matches=matches;rings=[];
  ctx.drawLumen70();assert.deepEqual(rings,[[555,y]]);
}
console.log("OK oscilação de 1 px e dois modos sem movimento");
Object.assign(p,{harbor:true,tide:2,buoy70:0,y:319});
let marks=[];
const translate=ctx.g.translate;
ctx.g.translate=(x,y)=>{translate(x,y);if(y===274)marks.push(x)};
for(const [x,side] of [[994,1037],[1005,1037],[1010,973]]){
  p.x=x;marks=[];ctx.drawBuoy70();assert.deepEqual(marks,[side]);
  assert(ctx.nearBuoy70());assert.equal(depth,0);
}
p.buoy70=1;marks=[];ctx.drawBuoy70();assert.deepEqual(marks,[]);
assert(!ctx.nearBuoy70());
console.log("OK sino lateral em três aproximações, removido após coleta");
