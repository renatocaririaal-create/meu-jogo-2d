const fs=require("node:fs"),assert=require("node:assert/strict");
const src=fs.readFileSync(__dirname+"/../src/feira.js","utf8");
const vendors=[{}, {}, {name:"Tova",vendor:2,x:2380,y:318}];
const marketLoaded=false,p={gold:20,pots:1},dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const hasWin=i=>!!(p.vale.victories&(1<<i)),flaskBadge=()=>"",tovaMemory=()=>"";
let request;
function dialog(title,body,actions){request=actions.find(([name])=>name==="Receber Frasco Estelar")?.[1]}
const open=eval(fs.readFileSync(__dirname+"/../src/npc72.js","utf8")+fs.readFileSync(__dirname+"/../src/carga72.js","utf8")+src.slice(src.indexOf('function tradeFair('),src.indexOf('function paintFair('))+';tradeFair');
for(const test of ["normal","longe","outro mapa","falta cogumelo","falta goblin","save antigo","falsa Tova","limite interno"]){
  p.vale={zone:1,fair:1,victories:48};p.x=2380;p.y=318;
  open(test==="falsa Tova"?{...vendors[2]}:vendors[2]);
  if(test==="longe")p.x+=70;
  if(test==="limite interno")p.x+=69.99;
  if(test==="outro mapa")p.vale.zone=4;
  if(test==="falta cogumelo")p.vale.victories=32;
  if(test==="falta goblin")p.vale.victories=16;
  if(test==="save antigo")p.vale={...p.vale};
  const accepted=typeof request?.()==="function";
  console.log(test,accepted,typeof request?.()==="function");
  if(process.argv[2]!=="observe"){
    assert.equal(accepted,test==="normal"||test==="limite interno");
    assert.equal(p.vale.fair,accepted?2:1);
    assert.equal(request?.(),undefined);
    assert.equal(p.gold,20);assert.equal(p.pots,1);
  }
}
