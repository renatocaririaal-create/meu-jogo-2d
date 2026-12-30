// Simula entradas no duelo isolado. O percurso móvel é um teste separado.
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const read=f=>fs.readFileSync(__dirname+'/../src/'+f+'.js','utf8');
const logic='let tusk=null;'+read('resina').split('function drawResinTrail')[0]+
 '\nfunction watchMove'+read('vigilia').split('function watchMove')[1].split('function watchStep')[0]+
 ';startTusk();this.read=()=>tusk';
function battle(dt){
 const c={p:{x:700,y:614,hp:100,lv:20,armor:0,vale:{zone:6},watch:{}},
 dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp:(a,b,c)=>Math.max(b,Math.min(a,c)),
 t:0,dashTime:0,max:()=>100,incoming:n=>c.dashTime>0?0:n,
 sounds:[],tuskSound66:v=>c.sounds.push(v),playAction:()=>{},say:()=>{},
 inArc:()=>true,connectBlade:()=>200,writes:0,save:()=>{c.writes++;return !c.fail}};
 vm.runInNewContext(logic,c);
 c.until=test=>{for(let j=0;j<800;j++){
    if(test())return;
    c.t+=dt;c.tuskStep(dt);
 }throw Error('tempo esgotado')};
 c.until(()=>c.read()?.phase==='mira');
 assert(c.read().crash);
 return c;
}
let n=0;
for(const dt of [.016,.033,.05,.08]){
 for(const [dy,dash,hp,time] of [[0,0,84,3.2],[0,1,100,4.4],[25.99,0,84,3.2],[26,0,100,4.4],[30,0,100,4.4],[34,0,100,3.2],[54,0,100,3.2]]){
   const c=battle(dt);
   c.p.y+=dy;c.dashTime=dash;
   c.until(()=>c.read()?.phase==='rachou');
   assert.equal(c.p.hp,hp);assert.equal(c.read().duration,time);
   assert.deepEqual(c.sounds,['mira','corrida','rachou']);
   assert.equal(c.read().hp,100);
   c.p.y=614;c.dashTime=0;
   c.until(()=>c.read()?.phase==='mira');
   assert(!c.read().precise66);
   c.p.y=560;c.until(()=>!c.read());
   assert.equal(c.p.watch.resin,1);assert.equal(c.writes,1);
   n++;
 }
}
const c=battle(.05);
c.p.y=560;c.until(()=>c.read()?.phase==='rachou');
c.p.y=614;c.fail=true;c.tuskHit(false,48);
assert.equal(c.p.watch.resin,0);assert.equal(c.read().hp,1);
assert.equal(c.read().duration,4.4);
c.fail=false;c.tuskHit(false,48);assert.equal(c.writes,1);
c.until(()=>c.t>=c.read().retry66);c.tuskHit(false,48);c.tuskHit(false,48);c.tuskFree();
assert.equal(c.writes,2);assert.equal(c.p.watch.resin,1);assert(!c.read());
const flee=battle(.05);
flee.p.y=500;flee.tuskStep(.05);assert(!flee.read());assert(!flee.p.watch.resin);
console.log(n,'duelos, duas colisões cada, falha recuperável e recuo OK');
