const fs=require("fs"),assert=require("node:assert/strict");
const src=file=>fs.readFileSync(__dirname+"/../src/"+file+".js","utf8");
let p={art:0,reserve:2},swing,chain,sync=0,tip="";
function syncArt(){sync++}
function say(s){tip=s}
const near=src("serra").split("function ridgeNear()")[1].split("function tradeCart")[0];
eval(src("artes").split("function swapWeapon")[0]+"function ridgeNear()"+near+src("arsenal")+`
let count=0,invalid=0;
for(let a=0;a<4;a++)for(let r=0;r<4;r++)if(a!==r)for(let i=0;i<4;i++){
 p={art:a,reserve:r,x:752,y:310,vale:{zone:10},gold:22};
 const before=structuredClone(p);
 const preview=rackPreview(i);
 assert(preview.includes(disciplines[i][0]));
 assert(preview.includes("Reserva · "+disciplines[a===i?r:a][0]));
 assert(preview.includes(String(disciplines[i][2]).replace(".",",")));
 assert.deepEqual(before,p);
 chain=2;swing={};sync=0;tip="";
 const done=rackEquip(i);
 assert.equal(sync,0);assert.equal(tip,"");assert.equal(chain,2);
 if(i===a){assert.equal(done,undefined);assert.deepEqual(p,before)}
 else{
  assert.deepEqual(p,{...before,art:i,reserve:a});
  done();assert.equal(sync,1);assert.equal(swing,null);assert.equal(chain,0);
  assert(tip.includes(disciplines[i][0]));
 }
 count++;
}
for(const [i,x=752,y=310,zone=10] of [[-1],[4],[null],[2.5],["2"],[NaN],[0,699],[0,750,483],[0,750,310,1],[0,370],[0,550,240]]){
 p={art:1,reserve:2,x,y,vale:{zone}};
 const before=structuredClone(p);
 assert.equal(rackPreview(i),"");assert.equal(rackEquip(i),undefined);assert.deepEqual(before,p);invalid++;
}
console.log(count,"combinações",invalid,"casos inválidos");
`);
