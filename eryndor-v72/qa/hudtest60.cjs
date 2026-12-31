const fs=require("fs"),assert=require("assert");
const p={vale:{zone:2},x:350,y:150,archive60:0,guide60:false},valeFoes=[],t=2;
const resident=()=>({x:1160,y:343}),valeTarget=()=>({i:2}),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),hasWin=()=>true;
eval(["arquivo60","coroas","hud60"].map(f=>fs.readFileSync("src/"+f+".js","utf8")).join("\n")+`
function check(expected){const got=archiveHint60();assert.equal(got,expected);console.log(got||"selo preservado")}
for(let z of [2,3]){
 p.vale.zone=z;let ice=z===2;p.x=ice?350:510;p.y=ice?150:506;p.archive60=0;check("Ler inscrição");
 p.archive60=ice?1:2;check(ice?"Volte ao salão ↓":"Volte ao salão ↑");p.archive60=0;
 p.y=ice?228:450;check(ice?"Livro ↑":"Livro ↓");p.y=ice?267:410;check(ice?"Abrigo ↑":"Abrigo ↓");
 valeFoes.push({id:crownId(),pattern:ice?"ring":"split",wind:1});check(ice?"Centro seguro":"Fique entre os raios");
 valeFoes[0].id--;check("Saia da marca!");valeFoes[0].wind=0;valeFoes[0].openUntil=3;check("Ataque agora!");valeFoes.pop();
 p.x=470;p.y=343;check("");
}
p.vale.zone=1;
for(let b=0;b<4;b++){p.archive60=b;assert(archivePanel60().includes([0,1,1,2][b]+"/2"));console.log(archivePanel60())}
for(const [x,result] of [[470,"Sena →"],[1300,"Sena ←"],[1160,"Fale com Sena"]]){p.x=x;assert.equal(senaHint60(),result);console.log(result)}
p.guide60=true;assert(!senaHint60());assert(archivePanel60().includes("+8"));console.log(archivePanel60());
`)
