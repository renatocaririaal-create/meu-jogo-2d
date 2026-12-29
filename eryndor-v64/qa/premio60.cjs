const fs=require("fs"),assert=require("assert"),vm=require("vm");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
const source=read("estado").split("let keys")[0]+read("premio60")+
  "\nObject.assign(this,{p,max,awardGuide60})";
function load(s){
 const c={structuredClone,localStorage:{getItem:key=>key==="elden60"?JSON.stringify(s):null},valeTarget:()=>({i:c.who}),who:2};
 vm.runInNewContext(source,c);return c;
}
for(const archive60 of [0,1,2,3,4,"3"])for(const guide60 of [true,false,"true"]){
 const c=load({archive60,guide60,vale:{zone:1},hp:81,lv:1});
 assert.equal(c.max(),archive60===3&&guide60===true?108:100);
 const ok=archive60===3&&guide60!==true;
 assert.strictEqual(c.awardGuide60(),ok);assert.strictEqual(c.awardGuide60(),false);
 assert.equal(c.p.hp,ok?89:81);
 assert.equal(load(c.p).max(),archive60===3?108:100);
}
const c=load({archive60:3,vale:{zone:1},lv:1});
for(const hp of ["81",0,101,NaN,1.5]){c.p.hp=hp;assert(!c.awardGuide60())}
c.p.hp=100;c.who=1;assert(!c.awardGuide60());c.who=2;c.p.vale.zone=2;assert(!c.awardGuide60());
c.p.vale.zone=1;assert(c.awardGuide60());assert.equal(c.p.hp,108);
console.log("OK bússola, 18 combinações, alvo, região e vida");
const letter=read("vale").split("function letter(stage){")[1].split("\n  }")[0];
for(const gold of [10,Number.MAX_SAFE_INTEGER-45,Number.MAX_SAFE_INTEGER-44,-1,1.5,"9"]){
 const ctx={p:{gold},a:{letter:2},say:()=>{}};
 vm.runInNewContext("function pay(stage){"+letter+"}\npay(2);pay(2)",ctx);
 const accepted=gold===10||gold===Number.MAX_SAFE_INTEGER-45;
 assert.strictEqual(ctx.p.gold,accepted?gold+45:gold);assert.equal(ctx.a.letter,accepted?3:2);
}
console.log("OK escola, seis saldos e tentativas repetidas");
