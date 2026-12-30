function mineLabel64(){
  const title="<small>MINA DOS ECOS</small>";
  if(p.caveQuest===2)return title+"Volte até Mira";
  if(p.caveQuest===3)return title+hammerHint();
  const e=caveEnemies.find(a=>a.boss&&!a.hammer&&a.hp>0);
  if(!e)return title+"← Saída";
  const d=dist(p,e);
  if(d>165)return title+(p.x>e.x?"← Golem de cristal":"Golem de cristal →");
  const phase=e.awake?"II":"I";
  let tip=e.nextRing64?"A seguir · anel":"A seguir · círculo";
  if(e.warn>0){
    if(golemDanger64(e,d)){
      tip=e.ring64&&d<(e.radius+e.inner64)/2?"Aproxime-se!":"Afaste-se!";
    }else tip=e.ring64&&d<e.inner64?"Mantenha o centro":"Fique de fora";
  }else if(e.open64>0)tip=d>97?"Avance e ataque!":"Revide agora!";
  return "<small>GOLEM • "+phase+"</small>"+tip;
}
function coastLabel64(){
  const coast="<small>COSTA DE LÚMEN</small>";
  if(!p.beacon)return coast+(atBeacon()?"Examinar farol":"Farol "+bearing62(180,333));
  if(p.signal64===3||p.caveQuest!==3)return coast+"Farol aceso • Elden →";
  const progress="<small>Farol aceso · "+p.signal64+"/3</small>";
  if(atBeacon())return progress+"Observar o mar";
  return progress+"Sinais "+bearing62(180,333);
}
