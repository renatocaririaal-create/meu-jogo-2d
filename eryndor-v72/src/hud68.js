// A leitura usa a mesma marca fixa que decide o dano no impacto.
function spiderHint68(e){
  if(e.wind>0){
    if(!spiderDanger68(e,p))
      return e.inner68&&dist(p,e.mark)<e.inner68?"Centro seguro":"Fique fora da marca";
    if(e.pattern68==="ring")return dist(p,e.mark)*2<e.inner68+e.radius?
      "Anel · vá ao centro!":"Anel · saia da marca!";
    return e.pattern68==="bite"?"Mordida · recue!":"Teia · saia da marca!";
  }
  return e.stun>0&&dist(p,e)<=108?"Aranha · ataque!":"";
}
function nestHint68(){
  if(p.ridge.raid||p.bell61===2||p.x>842)return "";
  if(p.nest68===1)return nearNest68()?"Devolva os ovos":"Ninho de seda "+bearing62(355,602);
  if(!p.nest68&&p.x<455&&p.y>500)
    return dist(p,{x:196,y:692})<55?"Entre na gruta":"Gruta "+bearing62(196,692);
  return "";
}
