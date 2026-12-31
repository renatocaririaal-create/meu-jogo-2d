function coastHint70(){
  if(pilot)return channelLabel();
  if(p.buoy70===1&&!atBeacon())
    return "<small>BOIA DO SINO</small>"+(jettyNear()?"Fale com Dina":"Dina no cais "+bearing62(485,339));
  if(jettyNear())return "<small>CAIS DAS ANDORINHAS</small>"+(p.channel===3?"Barca para Âmbar":"Sondagem · "+p.channel+"/3");
  return coastLabel64();
}

// A ameaça termina onde a pinça vai parar. Desconte o trecho já percorrido.
function laneDanger70(b){
  return Math.abs(p.y-b.ty)<22 &&
    p.x>Math.min(b.x,b.end70)-22 && p.x<Math.max(b.x,b.end70)+22 &&
    (b.warn>0||!b.contact70);
}

function harborHint70(){
  if(crabActive()&&p.x>=770){
    const boss="<small>CASCO-REI</small>";
    if(crab.warn>0||crab.dash70>0){
      const line=crab.turn%2;
      const danger=line?laneDanger70(crab):dist(p,crab)<71;
      return boss+(!danger?"Fique de fora":line?"Saia da faixa "+(crab.ty<310?"↓":crab.ty>399?"↑":"↕"):"Saia do círculo");
    }
    if(crab.open70>0)return boss+(dist(p,crab)>disciplines[p.art][1]+22?"Aproxime-se":"Ataque! +"+bonus70());
    return boss+(crab.turn%2?"A seguir · faixa":"A seguir · círculo");
  }
  if(p.tide===1&&!crabActive()){
    const count=litCount(),target=portTarget();
    const title="<small>Lanternas · "+count+"/3</small>";
    if(target?.i!==undefined)return title+target.name;
    const pending=lamps.filter((_,i)=>!(p.lamps&(1<<i)));
    const next=pending.reduce((a,b)=>dist(a,p)<=dist(b,p)?a:b);
    return title+"Lanterna "+bearing62(next.x,next.y);
  }
  if(p.tide<2)return "";
  // A ação ao alcance precede qualquer indicação à distância.
  const target=portTarget(),bell="<small>BOIA DO SINO</small>",glass="<small>MARÉ DE VIDRO</small>";
  if(target?.buoy)return bell+target.name;
  if(target?.wreck)return glass+target.name;
  if(target?.npc?.id==="ines"&&p.tide===2)return "<small>PÉROLA</small>Fale com Inês";
  if(target?.npc?.id==="luz"&&p.pennant===1)return "<small>SINAL</small>Fale com Luz";
  if(p.lens58===1){
    const luz=ports[3];
    return glass+(target?.npc===luz?"Fale com Luz":"Luz "+bearing62(luz.x,luz.y));
  }
  if(p.x>820||p.tide===3){
    if(!p.buoy70)return bell+"Boia "+bearing62(1005,306);
    if(!p.lens58)return glass+"Destroços "+bearing62(1030,395);
  }
  if(p.tide===2)return "<small>PÉROLA</small>Dê a pérola a Inês "+bearing62(ports[0].x,ports[0].y);
  if(p.buoy70===1&&p.tide===3)return bell+(p.channel===3?
    (quayNear()?"Barca a Lúmen":"Barca "+bearing62(411,386)):"Dina em Lúmen");
  return "";
}
