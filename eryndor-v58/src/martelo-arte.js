// Pancada grave e estalo curto, com os mesmos controles de volume e silêncio do combate.
function hammerSound(){
  playAction(7,.72,.86);
  playAction(6,1.36,.48);
}
function hammerArt(e){
  const ready=e.warn>0, slam=e.impact>0, open=e.openFor>0;
  const lift=ready?Math.min(1,1-e.warn/e.windup):0;
  const step=e.walking?Math.sin(t*10)*3:0;
  const coal="#282538", hot=ready?"#ff5d36":open?"#67fbef":"#ffbd48";
  g.save();
  g.translate(e.x,e.y);
  g.lineJoin="round";
  if(ready||slam){
    ellipse(0,0,e.radius,e.radius,slam?"#ffd38e47":"#f12d4140");
    g.lineWidth=1.5;g.strokeStyle=slam?"#ffefb3":"#ff9375";g.stroke();
    g.beginPath();g.arc(0,0,e.radius-3,-Math.PI/2,(slam?1:lift)*Math.PI*2-Math.PI/2);
    g.strokeStyle="#fff4b2";g.lineWidth=3;g.stroke();
  }
  ellipse(1,0,24,7,"#100e2390");
  for(const side of [-1,1]){
    g.save();g.translate(side*10,Math.min(0,step*side));
    box(-5,-20,10,16,coal);
    shape("M-7 0L-6 -10H5L8 -3V0Z","#855041",coal,2);
    box(-5,-9,10,2,"#ebb66a");
    g.restore();
  }
  g.save();
  g.translate(e.flash>0?-3:0,slam?7:open?4:Math.abs(step)*-.8+Math.sin(t*3));
  const metal=e.flash>0?"#fff5d1":fade(-15,-38,13,-16,"#ffc479","#814135");
  shape("M-15 -40L-20 -30L-13 -13L0 -9L13 -13L19 -32L14 -40Z",metal,coal,2);
  shape("M-14 -32L-7 -28L-10 -25L-3 -22M12 -14L10 -20L5 -19",null,hot,2);
  ellipse(0,-23,8,8,coal);
  ellipse(0,-23,open?7:4,open?7:4,hot);
  glow(0,-23,open?19:10,hot+"99",hot+"00");
  if(!open)for(const x of [-3,2])box(x,-29,1.6,12,coal);
  shape("M-12 -37L-9 -50L0 -53L9 -50L12 -37L0 -34Z",metal,coal,2);
  shape("M-9 -45L0 -43L9 -45L7 -38H-7Z",coal);
  for(const side of [-1,1]){
    ellipse(side*4,-41,2.6,1.3,hot,-side*.3);
    g.save();g.scale(side,1);
    shape("M12 -32L15 -42L24 -39L28 -30L22 -26L13 -28Z",metal,coal,2);
    ellipse(20,-34,2,2,"#ffe29e");
    g.restore();
  }
  box(-25,-28,9,10,coal);
  shape("M-28 -22H-14L-15 -10H-26Z",metal,coal,2);
  g.translate(23+lift*7,-23);
  g.rotate(slam?1.94:open?2.04:1.08-lift*1.12+step*.035);
  box(-3,-29,6,39,coal);box(-1,-27,2,36,"#bc7547");
  shape("M-15 -36H13L16 -32V-22L13 -19H-15Z","#545468",coal,2);
  box(-13,-34,25,3,"#a9bdc0");
  for(const x of [-10,5])box(x,-35,4,15,"#d48b45");
  box(-4,-29,7,3,hot);
  ellipse(0,0,7,7,coal);ellipse(0,0,5,5,metal);
  g.restore();
  if(slam)for(let i=0;i<7;i++){
    const a=i*.49;
    ellipse(37+Math.cos(a)*19,-3-Math.sin(a)*(13+4*Math.sin(t*32+i)),3,1,"#ffdb73",-a);
  }
  tag(0,-72,ready?"Saia do círculo!":open?"Lâmina +15":"Martelo da forja",ready?"#ffc292":open?hot:"#ffedc0");
  box(-24,-69,48,5,coal);
  box(-23,-68,46*Math.max(0,e.hp/e.life),3,"#ff756a");
  g.restore();
}
