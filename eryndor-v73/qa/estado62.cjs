const fs=require("fs"),vm=require("vm"),assert=require("assert/strict");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
for(const [wins,oath,star62,expected] of [[3,0,2,0],[7,0,1,1],[7,0,2,1],[7,1,2,2],[7,2,2,2],[7,1,"2",0]]){
 const prior=JSON.stringify({bruma:{wins,oath},star62,vale:{zone:5},bell61:3,cargo61:'ore'});
 const data={elden62:prior};
 const c={structuredClone,room:null,aid:0,localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>{data[k]=v}}};
 vm.runInNewContext(read("estado").split("let keys")[0]+';'+read("combate").split("function live")[0]+read("ponte63")+';save()',c);
 const result=JSON.parse(data.elden73);
 assert.equal(data.elden62,prior);
 assert.equal(result.star62,expected);
 assert.equal(result.cargo61,"ore");
}
const c={p:{vale:{zone:4},bruma:{wins:1}},crossing:null,brumaTarget:()=>"Câmara",say(){},depart(z){c.crossing=z}};
vm.runInNewContext(read("observatorio62")+read("duelo62")+read("coroas").split("function sheltered60")[1].split("function regroup60")[0].replace("(a=p)","function sheltered60(a=p)"),c);
c.enterSky62();assert.equal(c.crossing,null);
c.p.bruma.wins=3;c.enterSky62();assert.equal(c.crossing,5);
c.crossing=null;c.p.vale.zone=5;
assert.ok(c.sheltered60({x:209}));
assert.ok(!c.sheltered60({x:210}));
c.leaveSky62();assert.equal(c.crossing,4);
console.log("OK seis perfis, preservação de carga, acesso, limiar e saída");
