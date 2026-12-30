// Casco-Rei • Só o estado transitório do encontro vive em crab.
function bonus70(){return crab.open70>0&&p.x>=770&&crabActive()?8:0}
// Evita um quadro extra quando a subtração deixa um resíduo de ponto flutuante.
function countdownCrab70(time,dt){return time-dt>1e-9?time-dt:0}
function contactCrab70(){
  const b=crab;
  b.contact70=true;
  b.evaded70=dashTime>0;
  p.hp-=incoming(Math.max(1,(b.turn%2?24:18)-3*p.armor));
  if(p.hp>0)return false;
  p.x=148;p.y=352;p.hp=max();ally={x:125,y:352};resetCrab();resetInput();
  save();say("Inês resgatou você • Lanternas mantidas");
  return true;
}
function finishCrab70(){
  const b=crab;
  b.turn++;
  b.dash70=0;b.impact70=.2;
  b.open70=(!b.contact70||b.evaded70)?1.15:0;
  b.wait=b.open70||.78;
}
function crabStep70(dt){
  const b=crab;
  if(!crabActive()||p.x<770){
    // Uma retirada cancela a ação, sem curar o chefe nem repetir um contato.
    if(b.dash70>0&&b.contact70)b.turn++;
    b.warn=b.dash70=b.impact70=b.open70=b.flash=0;
    b.contact70=b.evaded70=false;
    b.wait=.55;
    return;
  }
  b.flash=Math.max(0,b.flash-dt);
  b.impact70=countdownCrab70(b.impact70,dt);
  b.open70=countdownCrab70(b.open70,dt);
  if(b.warn>0){
    b.warn=countdownCrab70(b.warn,dt);
    if(b.turn%2)b.y=b.ty+(b.startY70-b.ty)*b.warn/.9;
    if(b.warn>0)return;
    b.contact70=b.evaded70=false;
    if(!(b.turn%2)){
      if(dist(b,p)<71&&contactCrab70())return;
      return finishCrab70();
    }
    b.dash70=Math.abs(b.end70-b.x)/480;
    return;
  }
  if(b.dash70>0){
    const from=b.x;
    b.dash70=countdownCrab70(b.dash70,dt);
    b.x=b.end70-b.dir70*480*b.dash70;
    // Varre todo o trecho do quadro, inclusive as pontas da pinça.
    if(!b.contact70&&Math.abs(p.y-b.ty)<22&&p.x>Math.min(from,b.x)-22&&p.x<Math.max(from,b.x)+22){
      if(contactCrab70())return;
    }
    if(!b.dash70)finishCrab70();
    return;
  }
  b.wait=countdownCrab70(b.wait,dt);
  if(b.open70||b.impact70)return;
  const d=dist(b,p);
  if(b.wait<=0&&d<(b.turn%2?156:66)){
    b.ty=p.y;b.startY70=b.y;
    b.dir70=p.x<b.x||p.x===b.x&&b.x>920?-1:1;
    if(b.x<800&&b.dir70<0&&b.x-p.x<22)b.dir70=1;
    if(b.x>1040&&b.dir70>0)b.dir70=-1;
    b.end70=clamp(b.x+b.dir70*156,780,1060);
    b.warn=.9;
  }else if(d>42){
    b.x=Math.max(780,b.x+(p.x-b.x)*dt*43/d);
    b.y+=(p.y-b.y)*dt*43/d;
  }
}
