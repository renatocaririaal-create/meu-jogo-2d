// A ponte protege os dois lados. A mira só muda no começo de cada aviso.
const vesperGate62=210;
function vesperDamage62(e,m){
  const base=connectBlade(e,m);
  e.flash=.16;
  if(!(t<e.openUntil))return base;
  e.openUntil=0;
  strike.shown=Math.ceil(base*1.45);
  if(e.hp>base&&e.hp<=strike.shown)
    finishes.push({x:e.x,y:e.y,start:t,scene:battleScene()});
  const heal=p.alloy67===true?alloyHeal67():0;
  if(e.hp>strike.shown||heal)say("Brecha aproveitada · +45%"+(heal?" · +"+heal+" PV":""));
  return strike.shown;
}
function vesperWalk62(e,target,dt){
  const dx=Math.max(260,target.x)-e.x,dy=target.y-e.y;
  const k=Math.min(1,dt*61/Math.max(1,Math.hypot(dx,dy)));
  moveSky62(dx*k,dy*k,e);
}
function vesperStep62(e,dt){
  e.flash=Math.max(0,(e.flash||0)-dt);
  if(p.x<vesperGate62){
    e.wind=e.openUntil=e.phase=0;
    e.repeat62=false;
    e.impact=null;
    e.wait=.5;
    vesperWalk62(e,e.home,dt);
    return;
  }
  if(e.wind>0){
    e.wind=Math.max(0,e.wind-dt);
    if(e.wind>0)return;
    e.impact=t;
    const missed=dashTime>0||(e.line?Math.abs(p.y-e.ty)>=28:
      dist(p,{x:e.tx,y:e.ty})>=e.radius);
    e.wait=missed?1.28:.48;
    e.openUntil=missed?t+e.wait:0;
    if(!missed)p.hp-=incoming(Math.max(4,Math.round(max()*.28)-3*p.armor));
    return;
  }
  e.wait-=dt;
  // Aproveitar a brecha não encurta a recuperação de Vésper.
  if(e.wait>0&&e.impact!=null)return;
  const d=dist(p,e);
  // Entre golpes, avance por até um segundo antes de voltar a mirar de longe.
  // Na boca da ponte, encerre a aproximação ao alcançar o limite da guarda.
  const approach=e.impact!=null&&e.wait>-1&&d>30&&
    Math.hypot(Math.max(260,p.x)-e.x,p.y-e.y)>1;
  if(e.wait<=0&&d<145&&!approach){
    // No duelo diário, o segundo círculo mira a posição atual.
    e.line=e.phase===0;
    e.repeat62=e.phase===2;
    e.phase=(e.phase+1)%(e.echo?3:2);
    e.tx=p.x;e.ty=p.y;
    e.radius=e.repeat62?48:55;
    e.wind=e.delay=e.repeat62?.68:e.echo?.74:.82;
    vesperSound62(e);
  }else if(d>30)vesperWalk62(e,p,dt);
}
