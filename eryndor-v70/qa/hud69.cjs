const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const p={vale:{zone:10},x:750,y:380,star62:1,bruma:{}};
const c=vm.createContext({p,say(){},ridgeNear:()=>p.x<300?"Biblioteca":"Arsenal"});
for(const n of ["combate69","historia69","hud69","observatorio62"])
 vm.runInContext(fs.readFileSync("src/"+n+".js","utf8"),c);
const check=re=>assert.match(c.castleGoal62(),re);
check(/Juramento/);
c.startDrill69();check(/1.*faixa/);
c.stepDrill69(1.45);check(/Tente/);c.stepDrill69(.32);
p.y=315;check(/Fique/);c.stepDrill69(1.45);check(/Prepare/);
c.stepDrill69(.32);check(/Ataque/);c.hitDrill69();check(/2.*disco/);
p.y=411;check(/Fique/);c.stepDrill69(1.45);c.stepDrill69(.32);check(/Aproxime/);
p.y=383;check(/Ataque/);p.y=490;c.stepDrill69(.1);
p.drill69=1;check(/Biblioteca ↖/);p.y=320;check(/Biblioteca ←/);
p.x=200;check(/Cora.*prêmio/);
p.drill69=2;check(/Juramento/);assert.match(c.courtSummary69(),/Gume.*\+3.*contra/);
p.drill69=3;assert.match(c.courtSummary69(),/Égide.*\+10/);
console.log("HUD · treino, Cora, lições e retorno ao objetivo anterior");
