function sentinelHint67(){
  const field=p.vale.zone===4;
  if(field?p.y<=402:sheltered60())return "";
  const attack=valeFoes.find(e=>e.wind>0);
  const e=attack||valeFoes.find(e=>e.openUntil>t);
  if(!e||(e.id!==0&&e.id!==2))return "";
  const title="<small>"+e.name+"</small>";
  if(!attack)return title+"Brecha · +45%!";
  const gap=Math.hypot(p.x-e.tx,p.y-e.ty);
  if(gap>=e.radius)return title+"Fique fora da marca";
  if(e.id===0)return "<small>Mira adiante</small>Mude de rumo!";
  return title+(gap<e.core?"Centro seguro":"Entre no centro!");
}
function raviHint67(){
  if(p.alloy67||!hasWin(0)||!hasWin(2)||p.x>=1880)return "";
  const r=resident(3);
  return "<small>Liga · Solária</small>"+(dist(p,r)<70&&valeTarget()?.i===3?
    "Fale com Ravi":"Ravi "+bearing62(r.x,r.y));
}
