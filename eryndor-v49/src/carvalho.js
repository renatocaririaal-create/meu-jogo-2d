// A marca guarda a direção original inclusive ao retomar uma partida.
const oakOrc=w=>w.zone===0&&w.kind===4&&!w.invader;
const hammerAngle=w=>Math.atan2(w.mark.y-w.y,w.mark.x-w.x);
const hammerReach=76,hammerHalf=Math.PI*.32;
function facesHammer(w,a){
  const angle=hammerAngle(w);
  return (a.x-w.x)*Math.cos(angle)+(a.y-w.y)*Math.sin(angle)>=dist(w,a)*Math.cos(hammerHalf);
}
function inHammerArc(w,a){return dist(w,a)<=hammerReach&&facesHammer(w,a)}
function oakGuard(w,n){
  if(facesHammer(w,landingShot?.from||p)){
    w.ring=.18;
    return Math.ceil(n/2);
  }
  if(landingShot||!swing||swing.art>1)return n;
  w.warn=0;w.offBalance=1.1;w.wait=1.55;
  say("Guarda quebrada • +8");
  return n+8;
}
function drawHammerMark(w){
  if(!(w.warn>0||w.crush>0))return;
  const a=hammerAngle(w),u=w.warn>0?1-w.warn/1.08:1;
  g.save();g.translate(w.x,w.y);g.rotate(a);
  if(w.warn>0){
    for(const r of [hammerReach,hammerReach*u]){
      g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-hammerHalf,hammerHalf);g.closePath();
      g.fillStyle=r===hammerReach?"#aa202966":"#ff7d366e";g.fill();
      g.strokeStyle=r===hammerReach?"#ffdf88":"#ffb464";g.lineWidth=1.4;g.stroke();
    }
    for(let i=0;i<3;i++){
      g.save();g.translate(31+12*i,0);
      shape("M-4 -5L3 0L-4 5",null,"#fff8bd",1.6);g.restore();
    }
  }else{
    const k=1-w.crush/.38;
    g.globalAlpha*=1-k;
    for(let i=-2;i<=2;i++){
      g.save();g.rotate(i*.39);
      shape("M13 0L32 -3L42 2L69 0L43 5L33 2Z","#482b2b","#eba84f",1);
      ellipse(39+31*k,-7*Math.sin(k*Math.PI),5,3,"#ffe098",i+k);
      g.restore();
    }
  }
  g.restore();
}
function drawOakOrc(w){
  const edge="#252036",bark="#87442a",steel="#99b8c0",gold="#ffc06b";
  const up=w.warn>0?Math.min(1,(1-w.warn/1.08)*1.6):0;
  const hit=w.crush>0?w.crush/.38:0,stun=w.offBalance>0;
  const side=(w.warn>0||hit?w.mark.x:w.faceX??p.x)>=w.x?1:-1;
  const stride=w.walking?Math.sin(t*10+w.id):0;
  const hurt=clamp(w.flash/.14,0,1);
  const skin=hurt>.7?"#fff8ba":"#759853";
  g.save();g.translate(w.x,w.y);g.scale(side,1);
  ellipse(0,1,23,6,"#14223855");ellipse(0,0,16,4,"#13222e70");
  for(const s of [-1,1]){
    g.save();g.translate(9*s,-9);g.rotate(stride*s*.48);
    shape("M-5 -6L5 -5L5 3L9 6V9H-6Z","#473348",edge,1.6);
    box(-5,2,11,2,gold);g.restore();
  }
  g.translate(-hurt*4,hit*5+Math.abs(stride)*2+(stun?6:0)+Math.sin(t*3)*.7);
  g.rotate(-.17*up+.22*hit-.18*hurt);
  // Cabo longo, cabeça de carvalho e duas cintas de ferro.
  g.save();g.translate(-12+14*hit,-21-12*up);
  g.rotate(-.68+up*.44+hit*2.86+(stun?.9:0));
  shape("M-2 8V-24H2V8Z",bark,edge,1.3);
  shape("M-12 -30H11L14 -26V-19L10 -16H-12Z",bark,edge,1.6);
  box(-10,-28,19,2,"#d68c4a");
  for(const x of [-10,6]){box(x,-30,4,14,steel);box(x,-21,4,4,"#526376")}
  ellipse(12,-23,3,6,up>.8?gold:steel);g.restore();
  ellipse(-12+14*hit,-21-12*up,6,6,edge);ellipse(-12+14*hit,-21-12*up,5,5,skin);
  shape("M-15 -28L13 -30L16 -14L10 -5L0 -9L-11 -5Z","#5a3540",edge,1.6);
  shape("M-13 -24L9 -10L12 -15L-10 -29Z",bark,gold,1);
  shape("M-19 -23L-22 -31L-15 -29L-13 -36L-4 -27L-7 -20Z",steel,edge,1.5);
  g.save();g.translate(1,-34+(stun?4:0));
  for(const s of [-1,1]){
    g.save();g.scale(s,1);
    shape("M8 -3L19 -8L14 2L7 3Z",skin,edge,1.3);g.restore();
  }
  shape("M-12 -7Q0 -16 12 -7L13 8Q3 14 -10 9Z",skin,edge,1.4);
  shape("M-13 -5Q-10 -16 2 -14Q11 -14 13 -6L3 -3Z","#435265",edge,1.4);
  shape("M-4 -14L1 -19L5 -14L4 -4L0 -1Z",gold,edge,1);
  shape("M-8 -2L2 0L11 -3L9 2H-6Z",edge);
  for(const x of [-3,7]){
    ellipse(x,0,1.6,stun?.4:1.6,up?"#ff7455":"#ffe58a");
    shape("M"+(x-2)+" 8l-2 -6l5 5Z","#fff4cb",edge,.7);
  }
  g.restore();
  g.save();g.translate(14+up*4,-14-up*6);g.rotate(stun?.9:.14-up*.15);
  shape("M-9 -10L0 -14L10 -10V4L0 13L-10 5Z",w.ring>0?"#fff":bark,edge,2);
  shape("M-6 -8L0 -10L7 -8V3L0 9L-7 3Z","#57333b",up?gold:steel,2);
  shape("M0 -7L4 -1L0 5L-4 -1Z",gold);g.restore();g.restore();
  const y=w.y-(up?72:57);
  const overlap=Math.abs(w.x-p.x)<55&&y>p.y-50&&y<p.y+8;
  const tx=overlap?w.x+(w.x>=p.x?1:-1)*65:w.x;
  const ty=overlap?w.y-40:y;
  tag(tx,ty,stun?"Sem guarda":up?"Guarda frontal":"Orc do carvalho",up||stun?gold:cream);
  box(tx-18,ty+3,36,4,edge);box(tx-17,ty+4,34*w.hp/w.life,2,"#ff795c");
}
