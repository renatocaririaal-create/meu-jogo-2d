const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(__dirname+'/../src/'+n+'.js','utf8');
const p={lv:1,time:0,tide:1,harbor:true,channel:3,buoy70:0,beacon:true};
let msg,actions,marks,depth=0;
const noop=()=>{},c={p,t:0,ink:'black',cream:'white',battleScene:()=>'porto',recordVisit:()=>2,say:noop,stillWater64:{matches:false},
  dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),dialog:(_,s,a)=>{msg=s;actions=a},
  g:{save(){depth++},restore(){depth--},translate:noop,rotate:noop},
  shape:noop,ellipse:noop,glow:noop,box:x=>{if(x===14)marks++}};
const jobs=read('npcs');
vm.runInNewContext([jobs.slice(jobs.indexOf('function workShift'),jobs.indexOf('const shifts')),
  ...['npc58','npc64','npc70','porto','boia70','enseada','mare','historia58','economia58','rotas','historia70'].map(read),
  'crab.x=780;this.luz=ports[3];this.lamp=lamps[2];'].join('\n'),c);
let gap=Infinity;
for(let m=0;m<1440;m++){
 p.time=m/60;
 for(p.lamps=0;p.lamps<8;p.lamps++){
  c.portRoutine58(c.luz,3);
  p.routeKey='watch';assert.equal(c.dist(c.nextGate(),c.luz),0);
  gap=Math.min(gap,c.dist(c.luz,c.lamp));
  assert(c.luz.x+26<682-9);
  assert(c.luz.x+26<780-80);
  p.x=c.luz.x;p.y=c.luz.y;assert.equal(c.portTarget().npc,c.luz);
  p.x=682;p.y=365;if(!(p.lamps&4))assert.equal(c.portTarget().i,2);
 }
}
assert(gap>42);p.lamps=7;assert.match(c.portLine58(c.luz,2),/joia/);
for(p.tide of [2,3])for(p.harbor of [true,false])for(p.buoy70 of [0,1,2,3]){
 p.coast=!p.harbor;p.x=p.coast?485:411;p.y=p.coast?339:386;
 assert.match(c.portLine58(c.luz,2),[/nó azul/,/Dina/,/chapéu/,/telhas/][p.buoy70]);
 for(p.signal64=0;p.signal64<4;p.signal64++){
  c.dockTalk();assert(msg.includes(c.signalMemory64()));assert(msg.includes(c.dinaMemory70()));
  assert.equal(actions.length,p.coast&&p.buoy70?2:1);
  marks=0;c.dinaHands64(2);assert.equal(depth,0);assert.equal(marks,[0,0,3,1][p.buoy70]);
 }
}
console.log('OK 11520 turnos • distância mínima da lanterna',gap.toFixed(2),'• 64 diálogos e gestos');
p.tide=1;
for(const [i,hint] of [/três/,/Uma acesa/,/Uma acesa/,/aqui à direita/,/outras duas/,/meio/,/primeira/,/joia/].entries()){
 p.lamps=i;assert.match(c.luzMemory70(),hint);
}
let runs=0;
for(p.tide of [2,3])for(p.buoy70 of [0,1,2,3])for(const choice of [2,3]){
 Object.assign(p,{harbor:true,coast:false,pennant:1,lens58:0,pots:2,x:1030,y:395});
 assert(c.portTarget().wreck);c.harborTalk();actions[0][1]();assert.equal(p.lens58,1);
 for(let m=0;m<1440;m++){
  p.time=m/60;c.portRoutine58(c.luz,3);
  p.x=c.luz.x;p.y=c.luz.y;assert.equal(c.portTarget().npc,c.luz);
 }
 c.harborTalk();assert.match(msg,/faixa azul/);actions[1][1]();
 assert.equal(p.pennant,2);assert.equal(p.lens58,1);
 c.harborTalk();assert.match(msg,/encaixa a lente/);
 const take=actions[choice-2][1];take();take();
 assert.equal(p.pots,choice===3?3:2);assert.equal(p.lens58,choice);
 c.harborTalk();assert(msg.includes(c.luzMemory70()));assert(msg.includes(c.lensEpilogue58()));
 assert(!msg.includes('cacos'));runs++;
}
for(p.channel of [0,1,2,3])for(p.buoy70 of [1,2,3]){
 Object.assign(p,{coast:true,harbor:false,x:485,y:339});
 c.dockTalk();assert.equal(actions.length,2);assert.match(actions[1][0],/canoa|sondagem|Viajar/);
 actions[0][1]()();assert.match(msg,[null,/reb|equipe/,/pescadores/,/telhas/][p.buoy70]);
}
let pulls=[];
c.g.translate=(x,y)=>{if(x===16)pulls.push(y)};
for(p.buoy70 of [2,3])for(p.lightMode of [false,true])for(c.stillWater64.matches of [false,true]){
 pulls=[];for(let i=0;i<180;i++){c.t=i/60;c.dinaHands64(2)}
 assert.equal(pulls.length,180);
 assert.equal(pulls.filter((v,i)=>v>-10&&pulls[i-1]===-10).length,
 p.lightMode||c.stillWater64.matches?0:p.buoy70===2?3:1);
}
console.log('OK',runs,'sequências bandeira/lente, 12 acessos ao sino, 1440 quadros do cabo');
