function hammerEnemy(){
  return {x:785,y:290,home:{x:785,y:290},id:3,boss:true,hammer:true,
    life:410,hp:410,flash:0,walking:false,warn:0,windup:1.05,impact:0,
    openFor:0,radius:76,cd:0,echo:false};
}
function hammerDamage(e,m){
  const value=connectBlade(e,m);
  if(m||e.openFor<=0)return value;
  strike.shown=value+15;
  if(e.hp>value&&e.hp<=strike.shown)finishes.push({x:e.x,y:e.y,start:t,scene:battleScene()});
  return strike.shown;
}
function hammerStep(e,dt){
  const d=dist(e,p);
  e.openFor=Math.max(0,e.openFor-dt);
  if(e.warn>0){
    e.warn=Math.max(0,e.warn-dt);
    if(e.warn>0)return;
    e.impact=.2;
    hammerSound();
    const missed=d>=e.radius||dashTime>0;
    if(!missed){
      p.hp-=incoming(Math.max(1,(e.echo?24:39)-3*p.armor));
      if(p.hp<=0)return caveLost();
    }
    if(missed||guarding()){
      e.openFor=1.65;
      e.echo=false;
    }else e.echo=!e.echo;
    e.cd=e.echo?.23:1;
    return;
  }
  if(e.impact>0||e.openFor>0)return;
  if(e.cd<=0&&(e.echo||d<60)){
    e.radius=e.echo?52:76;
    e.windup=e.echo?.62:1.05;
    e.warn=e.windup;
    return;
  }
  // O segundo golpe cai exatamente sobre a primeira marca, mesmo na pausa.
  if(e.echo)return;
  const chase=d<220&&p.x>=565;
  const target=chase?p:e.home;
  const distance=dist(e,target);
  if(distance<=(chase?32:1))return;
  const step=Math.min(1,dt*51/distance);
  e.walking=true;
  e.x+=(target.x-e.x)*step;
  e.y+=(target.y-e.y)*step;
}
