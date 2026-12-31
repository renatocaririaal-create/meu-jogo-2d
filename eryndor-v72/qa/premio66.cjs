"use strict";
const fs=require('fs'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(__dirname+'/../src/'+name+'.js','utf8');
let room={id:1},p,log=[],dashDelay,dashTime,dashVector,t=11,guardStart=10.8,counterEnd,cd;
const say=m=>log.push(m),paused=()=>false,guarding=()=>true,playAction=()=>{},tuned=()=>true;
const {claim,offer,dash,hit}=eval(read('economia').split('function purchase')[0]+read('premio66')+
  'function dash()'+read('caverna').split('function dash()')[1].split('$("dash")')[0]+
  'function incoming(amount)'+read('artes').split('function incoming(amount)')[1].split('function defenseHUD')[0]+
  ';({claim:temperReward66,offer:forgeOffer66,dash,hit:incoming})');
function reset(){
  p={watch:{resin:2},temper66:0,x:320,y:320,gold:100,blade:0,armor:0,maxBlade:0,maxArmor:0,vale:{},bruma:{}};
  room={id:1};log=[];
}
function exact(a,b){assert(Math.abs(a-b)<1e-6)}
for(const choice of [0,1,2]){
 reset();
 if(choice){
   const result=claim(choice);
   assert.equal(log.length,0);result();assert.equal(log.length,1);
   assert.equal(claim(3-choice),undefined);assert.equal(p.temper66,choice);
   assert.equal(p.gold,100);assert.equal(p.watch.resin,2);
 }
 room=null;
 for(const stacked of [false,true]){
   dashDelay=0;p.spring=stacked?2:0;p.eve=stacked?5:0;p.vale.ring=stacked;
   dash();exact(dashDelay,(stacked?1.5:2.4)-(choice===1?.2:0));exact(dashTime,.18);
   dashTime=0;p.bruma.lights=stacked?3:0;p.eve=stacked?6:0;
   assert.equal(hit(50),0);exact(counterEnd-t,(stacked?3:1.5)+(choice===2?.6:0));
 }
}
for(const patch of [{y:342},{x:368},{y:301},{watch:{resin:1}},{watch:{resin:'2'}}]){
 reset();Object.assign(p,patch);assert.equal(claim(1),undefined);
}
for(const x of [NaN,1.5,3,'1',false]){reset();assert.equal(claim(x),undefined)}
for(const blade of [true,false]){
 const highest=blade?'maxBlade':'maxArmor',piece=blade?'blade':'armor';
 const offers=()=>{const a=[];offer(a,blade);return a};
 reset();p.gold=blade?105:80;
 for(let i=0;i<2;i++){
   const [[label,buy]]=offers(),price=(blade?[25,80]:[20,60])[i],before=p.gold;
   assert(label.endsWith(' • '+price));log=[];const after=buy();assert.equal(log.length,0);
   after();buy();assert.equal(log.length,1);assert.equal(p.gold,before-price);
   assert.equal(p[piece],i+1);assert.equal(p[highest],i+1);
 }
 assert.equal(p.gold,0);assert.equal(offers().length,0);
 for(const bad of [NaN,Infinity,-1,0.1,'20',Number.MAX_SAFE_INTEGER+1,19]){
   reset();p.gold=bad;offers()[0][1]();assert.equal(p.gold,bad);assert.equal(p[highest],0);
 }
 for(const rank of [null,-1,'0',0.5,3]){reset();p[highest]=rank;assert.equal(offers().length,0)}
 reset();const old=offers()[0][1];room=null;old();assert.equal(p.gold,100);
 reset();old();assert.equal(p.gold,100);
 reset();p[piece]=2;offers()[0][1]();assert.equal(p.gold,100);
}
console.log('OK • escolhas, combinações e tempos, alcance, preço, saldo, repetição e ofertas vencidas');
