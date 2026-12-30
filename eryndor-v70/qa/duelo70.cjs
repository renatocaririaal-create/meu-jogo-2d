const assert=require("node:assert/strict"),fs=require("node:fs");
const p={lv:1,tide:1},dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let ally,dashTime=0,hits=0,saved=0,guard=false;
const litCount=()=>3,max=()=>100,save=()=>++saved,say=()=>{},resetInput=()=>{};
const porto=fs.readFileSync("src/porto.js","utf8");
const artes=fs.readFileSync("src/artes.js","utf8"),blade=fs.readFileSync("src/lamina.js","utf8");
let t=5,guardStart=-10,counterEnd=-10,cd=0;
const guarding=()=>guard||t-guardStart<.62,lunaGuard=x=>x,foxAbsorb=x=>x,playAction=()=>{};
const landingShot=null,swing=null,chain=0,strikeDamage=()=>10,strike={},sparks=[],battleScene=()=>"porto",oakOrc=()=>false;
Object.assign(p,{harbor:true,bruma:{lights:0}});
eval(artes.slice(artes.indexOf("function incoming"),artes.indexOf("function defenseHUD")).replace("function incoming(amount){","function incoming(amount){hits++;")+
 blade.slice(blade.indexOf("function inArc"),blade.indexOf("function drawHits"))+
 porto.slice(porto.indexOf("let crab;"),porto.indexOf("function harborStep"))+fs.readFileSync("src/duelo70.js","utf8")+`
function start(x=940,y=350,turn=1,bx=850){
  resetCrab();Object.assign(p,{x,y,hp:100,armor:0,tide:1});
  hits=dashTime=0;guard=false;guardStart=counterEnd=-10;
  Object.assign(crab,{x:bx,turn,wait:0});crabStep70(.01);assert(crab.warn>0);
}
function go(){crabStep70(.91)}
start();go();assert.equal(hits,0);crabStep70(.1);assert.equal(crab.x,898);assert.equal(hits,0);
crabStep70(.05);assert.equal(p.hp,76);guard=true;crabStep70(.3);assert.equal(hits,1);assert.equal(bonus70(),0);
start();go();dashTime=.1;crabStep70(.16);dashTime=0;crabStep70(.2);assert.equal(p.hp,100);assert.equal(bonus70(),8);
crabStep70(1.16);assert.equal(bonus70(),0);
start(940,310);p.y=332;go();assert.equal(crab.y,310);crabStep70(.4);assert.equal(hits,0);assert.equal(bonus70(),8);
start(900,350,0);p.x=921;go();assert.equal(bonus70(),8);
start(900,350,0);p.x=920;p.armor=2;go();assert.equal(p.hp,88);assert.equal(crab.turn,1);
start();go();p.hp=2;crabStep70(.18);assert.equal(saved,1);assert.equal(p.x,148);assert.equal(p.hp,100);assert.equal(crab.turn,0);
start();go();p.x=769;crabStep70(.4);assert.equal(hits+crab.dash70,0);
for(const fps of [20,30,60,120])for(const [bx,x] of [[780,770],[1060,1060],[947,800],[900,1045],[800,770],[1040,1060],[790,770],[900,900]]){
 start(x,350,1,bx);
 for(let i=0;i<fps*1.4;i++)crabStep70(1/fps);
 assert.equal(crab.turn,2);assert.equal(hits,1);assert(crab.x>=780&&crab.x<=1060);
}
for(const phase of ["aviso","corrida","contato","abertura"]){
 start();crab.hp=51;crab.flash=.1;
 if(phase!=="aviso")go();
 if(phase==="corrida")crabStep70(.1);
 if(phase==="contato")crabStep70(.16);
 if(phase==="abertura"){p.y=400;crabStep70(.4);assert.equal(bonus70(),8)}
 p.x=769;assert.equal(bonus70(),0);crabStep70(.02);
 assert.equal(crab.flash+crab.warn+crab.dash70+crab.impact70+crab.open70,0);
 assert.equal(crab.turn,phase==="contato"||phase==="abertura"?2:1);assert.equal(crab.hp,51);
 p.x=crab.x;p.y=crab.y;crabStep70(.54);assert.equal(crab.warn,0);
 crabStep70(.01);assert.equal(crab.warn,.9);assert.equal(hits,phase==="contato"?1:0);
}
start();guardStart=t;go();crabStep70(.4);assert.equal(p.hp,100);assert(counterEnd>t);assert.equal(bonus70(),0);
start();guardStart=t-.3;go();crabStep70(.4);assert.equal(p.hp,92);assert.equal(bonus70(),0);
start();p.armor=99;go();crabStep70(.4);assert.equal(p.hp,99);
start(900,350,0);dashTime=.1;go();dashTime=0;
assert.equal(p.hp,100);const hp=crab.hp;hitCrab(false,60);assert.equal(crab.hp,hp-18);
for(let i=0;i<69;i++)crabStep70(1/60);
assert.equal(bonus70(),0);hitCrab(true,60);assert.equal(crab.hp,hp-28);
for(const y of [288,421])for(const offset of [21.99,22,22.01]){
 start(940,y);p.y+=y===288?offset:-offset;go();crabStep70(.4);
 assert.equal(hits,offset<22?1:0);
}
console.log("OK • 32 trajetórias, 4 reentradas, 6 limites verticais, defesa, dano, bônus, resgate");
`);
