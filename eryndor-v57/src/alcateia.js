// O bote percorre a faixa em 0,26 s. Um único contato por investida.
function wolfStep(e,d,dt){
  e.openFor=Math.max(0,e.openFor-dt);
  if(e.openFor>0||e.impact>0)return;
  if(e.warn>0){
    e.warn=Math.max(0,e.warn-dt);
    if(e.warn>.26)return;
    const u=1-e.warn/.26;
    const {x,y,dx,dy}=e.lane;
    e.x=x+dx*u;e.y=y+dy*u;e.leap=Math.sin(Math.PI*u)*10;
    if(!e.contact&&dist(e,p)<=20&&dashTime<=0){
      e.contact=true;
      p.hp-=incoming(Math.max(1,16-3*p.armor));
      if(p.hp<=0)return true;
    }
    if(!e.warn){
      e.leap=0;e.impact=.24;
      e.openFor=e.contact?0:1;
      e.cd=e.contact?1.1:1.55;
    }
    return;
  }
  const chase=p.x>130&&d<125;
  const busy=caveEnemies.some(a=>a.mineWolf&&a.hp>0&&a.warn>0);
  if(chase&&!busy&&e.cd<=0&&d<79){
    const k=Math.max(0,d-13)/Math.max(1,d);
    e.lane={x:e.x,y:e.y,dx:(p.x-e.x)*k,dy:(p.y-e.y)*k};
    e.faceX=p.x;e.warn=e.windup;e.contact=false;
    return;
  }
  const goal=chase?p:e.home,len=dist(e,goal);
  e.faceX=goal.x;
  if(len<=(chase?(busy?65:27):1))return;
  const k=Math.min(1,dt*58/len);
  e.walking=true;e.x+=(goal.x-e.x)*k;e.y+=(goal.y-e.y)*k;
}
function wolfTrail(e){
  const {x,y,dx,dy}=e.lane,L=Math.hypot(dx,dy);
  g.save();g.translate(x,y);g.rotate(Math.atan2(dy,dx));
  if(e.warn>0){
    g.beginPath();g.arc(0,0,20,Math.PI/2,1.5*Math.PI);
    g.arc(L,0,20,-Math.PI/2,Math.PI/2);g.closePath();
    g.fillStyle="#e345424f";g.fill();
    g.strokeStyle=e.warn>.26?"#ff916e":"#ffedba";g.lineWidth=1.6;g.stroke();
    g.translate(L*(.38+.62*Math.min(1,(e.windup-e.warn)/.68)),0);
    shape("M-6 -9L4 0L-6 9",null,"#fff6c5",2.4);
  }else{
    const v=1-e.impact/.24;
    g.translate(L,0);g.globalAlpha*=1-v;
    for(let i=0;i<8;i++){
      g.rotate(Math.PI/4);ellipse(9+v*16,0,4,1.6,e.contact?"#ff9651":"#90f9ff");
    }
  }
  g.restore();
}
function drawEchoWolf(e){
  const edge="#101932",fur=e.flash>0?"#fff6de":"#43658a",cold="#7aeaff";
  const crouch=e.warn>.26?Math.min(1,(e.windup-e.warn)*3):0;
  const air=e.leap/10,step=e.walking?Math.sin(t*15+e.id)*.48:0;
  ellipse(0,1,22-air*5,5-air*2,"#090e26aa");
  g.scale(e.faceX<e.x?-1:1,1);
  g.translate(-Math.max(0,e.flash)*24,-e.leap);
  for(const s of [-1,1])for(const j of [-1,1]){
    g.save();g.translate(10*s,-10+3*crouch);
    g.rotate(-s*(air*.98+j*step)+crouch*s*.48);
    shape("M-4 -3L3 -2L2 7L6 9L5 11H-2L-4 3Z",j<0?"#233653":fur,edge,1);
    box(-2,8,7,2,"#a0c8e0");g.restore();
  }
  g.translate(0,crouch*4+(e.openFor>0?3:0)-Math.abs(step)*3);
  g.save();g.translate(-11,-13);g.rotate(.19*Math.sin(6*t)-air*.4);
  shape("M2 -3Q-12 1 -18 -9L-17 -2L-21 -3Q-13 10 2 3Z",fur,edge,1.4);
  shape("M-18 -9L-17 -2L-21 -3L-13 3L-10 -1Z",cold);g.restore();
  shape("M-16 -9L-12 -18L5 -20L14 -24L18 -11L8 -5L-8 -8Z",fur,edge,1.6);
  for(let i=0;i<3;i++){
    g.save();g.translate(-6+i*6,-17-i);g.rotate(-.85+crouch*.34);
    shape("M-4 2L-3 -5L0 -10L4 -4L4 2Z",e.openFor>0?"#ffcf74":"#239fbf",edge,1);
    shape("M0 -9L0 -1L-3 -4Z",cold);g.restore();
  }
  g.translate(11,-17+(e.openFor>0?6:0));g.rotate(.18*crouch+air*.12);
  shape("M-9 2L-5 -6L-7 -15L2 -9L8 -13L10 -4L17 0L13 6L6 7L0 12L-2 7L-8 9L-5 4Z",fur,edge,1.6);
  shape("M-6 1L1 4L8 0L16 1L13 5L6 6L0 11Z","#ddeafa");
  shape("M2 -4L9 -3L5 0Z",e.warn>0?"#ff783f":cold,edge,.8);
  ellipse(16,0,2.4,1.8,edge);
  if(e.warn>0)glow(6,-2,9,"#ff792b99");
}
