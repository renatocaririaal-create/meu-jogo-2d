const fs=require("fs"),vm=require("vm"),assert=require("assert/strict");
const read=n=>fs.readFileSync("src/"+n+".js","utf8");
for(const z of [2,4,5])for(const id of (z===2?[0,1,2,3,4,5,6]:z===4?[0,1]:[2,3])){
 const p={x:700,hp:30,xp:10,lv:3,vale:{zone:z,days:3,victories:0},bruma:{oath:1,lastDuel:-1,wins:id===3?7:0}};
 const e={i:id===3?2:id,id,hp:1,echo:id===3};
 let ok=false;
 const c={p,t:2,vesperGate62:0,sheltered60:()=>false,landingShot:null,companyHit(){},dist:()=>0,inArc:()=>true,
 sentinelDamage:()=>2,connectBlade:()=>2,vesperDamage62:()=>2,grantXP(){p.lv++;p.hp=160;p.xp=2;return 20},say(){},fairGoal(){},duelReady:()=>true,save:()=>ok};
 vm.createContext(c);
 vm.runInContext(read("vitoria67")+read("vale")+read("bruma")+";this.test=a=>{valeFoes=[a];hitVale(false,90);return valeFoes.length}",c);
 const old=JSON.stringify(p);
 assert.equal(c.test(e),1);assert.equal(JSON.stringify(p),old);assert.equal(e.hp,1,z+" "+id);
 const seal=e.pending67;
 ok=true;assert.equal(c.test(e),0);assert.equal(p.lv,4);
 if(z!==2&&!e.echo)assert(seal&&p.bruma.seal===seal);
}
console.log("OK 11 derrotas de inimigos com falha e retomada");
