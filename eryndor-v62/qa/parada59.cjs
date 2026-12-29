const vm=require('vm'),assert=require('assert'),fs=require('fs')
const p={x:240,y:590,vale:{zone:7}}
let choices,result
const c={p,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),courier59:()=>({x:230,y:585}),
 incident:{x:245,y:591,fight:false},dialog:(a,b,list)=>choices=list,
 postStory59:()=>result='post',tradeCart:()=>result='shop'}
vm.runInNewContext(fs.readFileSync('src/postal.js','utf8'),c)
c.postTalk59()
assert.equal(choices.length,2)
choices[0][1]()();assert.equal(result,'post')
choices[1][1]()();assert.equal(result,'shop')
c.incident.fight=true;c.postTalk59();assert.equal(result,'post')
p.x=550;assert(!c.atPost59()&&!c.cartNear59())
console.log('OK posto e caravana, serviços simultâneos, incidente e saída')
