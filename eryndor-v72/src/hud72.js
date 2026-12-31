// O golpe já anunciado vence a indicação de caminho.
function trailLabel72(){
  const foe=valeFoes.find(e=>e.hp>0&&e.wind>0&&e.move72)
    ||valeFoes.find(e=>e.hp>0&&e.open>t&&dist(p,e)<210);
  if(!foe)return "";
  if(foe.open>t)return "<small>Brecha</small>Ataque +15";
  if(Math.hypot(p.x-foe.tx,p.y-foe.ty)>=foe.radius)return "<small>"+foe.move72+"</small>Fique fora";
  const tips={Esporos:"Recue",Bote:"Desvie de lado",Raízes:"Saia da marca",Abalo:"Recue mais"};
  return tips[foe.move72]?"<small>"+foe.move72+"</small>"+tips[foe.move72]:"";
}
function cargoLabel72(){
  if(p.vale.moss!==2||p.carga72===2||p.routeKey)return "";
  const delivery=p.carga72===1;
  if(!delivery&&p.x<1880)return "";
  const r=delivery?resident(1):vendors[0];
  const target=dist(p,r)<70?valeTarget():null;
  const action=(delivery?target?.i===1:target===r)?"Fale com "+r.name:r.name+(delivery?" em Aster":"")+" "+bearing62(r.x,r.y);
  return "<small>Manifesto</small>"+action;
}
function moonGoal72(menu=false){
  if(p.vale.moss===2){
    if(p.carga72===2)return "Manifesto entregue ✓";
    if(menu)return p.carga72===1?"Leve o manifesto a Nilo, em Aster.":"Retire o manifesto com Bram na Feira da Lua.";
  }
  return fairGoal().replace(/(?: ·)? \d+$/,"");
}
