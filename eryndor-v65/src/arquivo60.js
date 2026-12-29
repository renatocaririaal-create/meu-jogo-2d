function atArchive60(){
  const z=p.vale.zone;
  return z===2?Math.hypot(p.x-350,p.y-150)<43:z===3&&Math.hypot(p.x-510,p.y-506)<43;
}
// Faça a câmera acompanhar a passagem sem deslocar as arenas dos ecos.
function valeCamera60(cave){
  const base=clamp(p.y-vh*.62,0,Math.max(0,560-vh));
  if(!cave||p.vale.zone===5)return base;
  const k=clamp((p.vale.zone===2?253-p.y:p.y-435)/62,0,1);
  const aim=p.vale.zone===2?.48:.58;
  return base+(p.y-vh*aim-base)*k*k*(3-2*k);
}
// A camada antiga acaba em y=560. Continue o fundo na margem exposta.
function shelterDepth60(){
  const ice=p.vale.zone===2;
  if(ice?p.y>=253:p.y<=435)return;
  g.save();
  g.translate(ice?350:510,ice?0:560);
  if(ice)g.scale(1,-1);
  box(-940,-1,1880,400,fade(0,0,0,250,ice?"#102640":"#0c1427","#060e1d"));
  const color=ice?"#79dfff":"#ffac5d";
  for(let i=0;i<25;i++){
    const x=i*67%431-213,y=12+i*43%221;
    ellipse(x,y,1.3,1,ice?"#407e92":"#773d36");
    if(i%4===0)glow(x,y,10+4*Math.sin(t*2+i),color+"55");
  }
  g.restore();
}
