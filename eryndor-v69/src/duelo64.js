function golemDanger64(e,d){
  return d<e.radius&&(!e.ring64||d>=e.inner64);
}
function golemBeat64(e,d,dt){
  e.open64=Math.max(0,(e.open64||0)-dt);
  if(e.warn>0){
    e.warn=Math.max(0,e.warn-dt);
    if(e.warn)return;
    e.impact=.2;
    golemCue64(e,true);
    if(dashTime>0||!golemDanger64(e,d))e.open64=1.25;
    else p.hp-=incoming(Math.max(1,43-3*p.armor));
    e.cd=e.open64|| (e.awake ? .95 : 1.25);
    if(e.awake)e.nextRing64=!e.ring64;
    return p.hp<=0;
  }
  if(e.impact>0||e.open64>0)return;
  if(e.cd<=0&&d<(e.nextRing64?92:e.awake?75:64)){
    e.ring64=!!e.nextRing64;
    e.radius=e.ring64?99:e.awake?82:71;
    e.inner64=e.ring64?46:0;
    e.windup=e.ring64?1.04:e.awake ? .92 : 1.1;
    e.warn=e.windup;
    golemCue64(e);
    return;
  }
  // Sem alvo próximo, volta à posição inicial.
  const chase=d<165&&p.x>130;
  const target=chase?p:e.home;
  const distance=dist(e,target);
  if(distance<=(chase?34:1))return;
  const step=Math.min(1,dt*37/distance);
  e.walking=true;
  e.x+=(target.x-e.x)*step;
  e.y+=(target.y-e.y)*step;
}

function golemHit64(e,m){
  const raw=connectBlade(e,m);
  if(!(e.open64>0))return raw;
  e.open64=0;
  strike.shown=raw+12;
  if(e.hp>raw&&e.hp<=strike.shown)
    finishes.push({x:e.x,y:e.y,start:t,scene:battleScene()});
  return strike.shown;
}
