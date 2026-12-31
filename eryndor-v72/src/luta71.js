function mira71(e){
  if(e.id===3){
    e.giro71=-(e.giro71||1);
    if(walk){
      const x=p.x+25*direction[0],y=p.y+25*direction[1];
      if(free(x,y))return {x,y};
    }
  }
  return {x:p.x,y:p.y};
}
// A órbita muda de sentido a cada disparo. Aproximar-se ainda permite o Pulso.
function orbita71(e){
  const s=e.giro71||1;
  return {x:e.x+s*(p.y-e.y),y:e.y-s*(p.x-e.x)};
}
function pouso71(e){
  if(e.id!==2||dist(p,e)>32)return false;
  say("Pouso interceptado · ataque agora!");
  return true;
}
