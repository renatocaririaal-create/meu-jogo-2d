// Execute em v67 com v66 ao lado. Cenários isolados, sem alterar o save.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
for(const root of [fs.existsSync("../eryndor-v66/src")?"../eryndor-v66/src":"../v66/src",'src']){
 const fresh=root==='src';
 const source=fs.readFileSync(root+'/sentinelas.js','utf8').split('function sentinelArt')[0];
 function run(zone,id,speed,step,dt=.02,offset=60,dash=0,y=zone===4?495:340){
   const sounds=[],p={vale:{zone},x:300-speed*dt,y,hp:100,armor:0};
   const e={id,x:300+offset,y,wait:1.5*dt,wind:0,home:{x:300,y:495}};
   const c={p,t:1,regroup60:()=>false,sheltered60:()=>false,otherWind60:()=>false,
    dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp:(n,a,b)=>Math.max(a,Math.min(n,b)),
    watchMove(){},dashTime:dash,connectBlade:()=>20,incoming:x=>x,max:()=>100,
    say(){},strike:{},sentinelSound67:(e,key)=>sounds.push(key)};
   vm.runInNewContext(source,c);
   c.sentinelStep(e,dt);p.x=300;c.t+=dt;c.sentinelStep(e,dt);
   assert.equal(e.delay,id?.85:.72);
   const aim=e.tx,aimY=e.ty;assert(Number.isFinite(aim)&&Number.isFinite(aimY));
   if(step==='road')p.y=402;else p.x+=step;
   for(let i=0;i<120&&e.wind>0;i++){c.t+=dt;c.sentinelStep(e,dt)}
   assert.equal(e.tx,aim);assert.equal(e.ty,aimY);
   const bonus=c.sentinelDamage(e,true);
   assert.equal(c.sentinelDamage(e,true),20);
   return [aim-300,100-p.hp,bonus,sounds.join('/')];
 }
 for(const zone of [2,3,4])for(const id of zone===4?[0,2]:zone===2?[0]:[2]){
   const base=zone===4?id?19:13:id?15:10;
   const stationary=run(zone,id,0,0, .02,0);
   assert.equal(stationary[1],base);
   const moved=run(zone,id,id?0:150,id?21:-15);
   console.log(root,zone,id,'parado',stationary,'esquiva curta',moved);
   assert.equal(moved[1],fresh?0:base);
   assert.equal(moved[2],fresh?29:20);
   if(fresh)assert.equal(moved[3],'warn/miss/counter');
   assert.equal(run(zone,id,0,0,.02,60,1)[2],29);
   if(fresh&&id===0){
     for(const x of [26,27])assert.equal(run(zone,id,0,x)[1],x===26?base:0);
     for(const dt of [1/30,1/60,1/120]){
       assert.equal(run(zone,id,150,0,dt)[0],18);
       assert.equal(run(zone,id,450,0,dt)[0],22);
     }
   }
   if(fresh&&id===2){
     for(const step of [7,35,55])assert.equal(run(zone,id,0,step)[1],base);
     for(const step of [8,34,56,-14])assert.equal(run(zone,id,0,step)[1],0);
   }
   if(zone===4){
     const road=run(zone,id,0,'road',.02,12,0,418);
     console.log(root,'retorno à estrada',id,road);
     assert.equal(road[1],fresh?0:base);assert.equal(road[2],20);
   }
 }
}

// V67. Dois eixos, perda de contato e instante exato do fim da brecha.
{
 const source=fs.readFileSync('src/sentinelas.js','utf8').split('function sentinelArt')[0];
 const p={vale:{zone:2},x:294,y:332,hp:100,armor:0};
 const e={id:0,x:330,y:340,wind:0,wait:.03};
 const c={p,t:1,regroup60:()=>false,sheltered60:()=>false,otherWind60:()=>false,
   dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp:(n,a,b)=>Math.max(a,Math.min(n,b)),
   watchMove(){},dashTime:0,connectBlade:()=>20,incoming:x=>x,strike:{},say(){}};
 vm.runInNewContext(source,c);
 function tick(x,y){p.x=x;p.y=y;c.t+=.02;c.sentinelStep(e,.02)}
 tick(294,332);tick(300,340);
 assert(Math.abs(Math.hypot(e.tx-300,e.ty-340)-22)<1e-9);
 assert(Math.abs(e.tx-313.2)<1e-9&&Math.abs(e.ty-357.6)<1e-9);
 for(let i=0;i<40&&e.wind>0;i++)tick(280,300);
 assert.equal(e.openUntil,c.t+1.04);
 c.t=e.openUntil;
 assert.equal(c.sentinelDamage(e,true),20);
 tick(790,340);
 assert.equal(e.trackX,null);assert.equal(e.trackY,null);
 for(let i=0;i<82;i++)tick(790,340);
 tick(310,350);assert(e.wind>0);
 assert.deepEqual([e.tx,e.ty],[310,350]);
 console.log('V67 OK · diagonal, expiração da brecha e reentrada');
}
