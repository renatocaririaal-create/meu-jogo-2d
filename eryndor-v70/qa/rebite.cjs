const fs=require('fs'),assert=require('assert');
let code=fs.readFileSync(__dirname+'/../src/bruma.js','utf8').split('function strikeHUD')[0];
if(fs.existsSync(__dirname+'/../src/martelo-premio.js'))code+=fs.readFileSync(__dirname+'/../src/martelo-premio.js','utf8')
const p={caveQuest:3,hammer:1,items:{},gold:75},dmg=()=>100,spellDamage=dmg,landingShot=null,swing={},disciplines=[[0,0,0,1]],foxCharge=()=>0,trainArt=foxCharge;
Math.random=()=>.9;
let t=0;
eval(code+`
function hit(m=false,dt=.45){strike=null;t+=dt;return strikeDamage(m)}
console.log(hit(),hit(),hit());
if(typeof claimHammer==='function'){
 assert(claimHammer());assert(!claimHammer());
 assert(rivetInfo().includes("3/3"));
 console.log(hit(),hit(),hit());
 assert.equal(strikeDamage(false),173);
 hit();hit();assert.equal(hit(true),165);
 assert.equal(hit(true),100);hit();assert.equal(hit(),173);
 hit();hit();assert.equal(hit(false,1.13),100);
 assert.equal(p.gold,75);assert.deepEqual(p.items,{});
 p.caveQuest=2;p.hammer=1;assert(!claimHammer());
 p.hammer=2;hit();assert.equal(hit(),165);
 assert.equal(rivetInfo(),"");
}
`)
