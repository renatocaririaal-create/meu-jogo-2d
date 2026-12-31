// Nichos de 42 unidades entre as vigas. A luz das janelas fica livre.
function shopWall(id){
  for(const right of [false,true]){
    g.save();
    g.translate(right?432:208,275);
    box(-21,-67,42,67,fade(0,-67,0,67,"#73402e","#b66b3c"));
    for(let i=-19;i<21;i+=7)box(i,-66,1,65,"#5029386b");
    box(-21,-67,42,5,"#3d182e70");
    const gold="#f4c66c";
    if(id===0&&!right){
      box(-19,-54,38,43,wood);
      box(-17,-52,34,39,"#ac6942");
      for(let i=0;i<4;i++){
        g.save();g.translate(i%2?8:-8,i<2?-47:-29);
        g.rotate([-.08,.13,.09,-.1][i]);
        box(-6,1,13,15,"#532f32");box(-6,0,12,14,cream);
        for(const y of [4,7,10])box(-4,y,y===10?5:8,1,"#bd8253");
        ellipse(0,0,1.6,1.6,"#b73539");g.restore();
      }
    }else if(id===0||id===3&&!right){
      shape("M-16 -57H16V-20L0 -8L-16 -20Z",gold,wood);
      shape("M-14 -54H14V-22L0 -11L-14 -22Z",room.tone);
      shape("M0 -48L4 -37L12 -34L4 -31L0 -21L-4 -31L-12 -34L-4 -37Z",gold);
      box(-19,-59,38,3,gold);
    }else if(id===1&&!right||id===3&&right){
      for(let j=0;j<8;j++)for(let i=-1;i<=1;i++){
        const x=i*16-8+(j%2)*8;
        box(Math.max(x,-21),-64+j*8,Math.min(21,x+15)-Math.max(x,-21),7,
            (i+j)%2?"#807076":"#a18377");
      }
      shape("M-16 -4V-28A16 16 0 0 1 16 -28V-4Z","#2a1b2b",wood,2);
      for(let i=0;i<5;i++){
        g.save();g.translate((i-2)*5,-8);
        g.scale(.85,1+.22*Math.sin(7*t+i*3));
        shape("M0 0Q-9 -4 1 -20Q1 -12 5 -10Q8 -3 0 0","#ff792d");
        ellipse(0,-5,3,5,"#ffe878");g.restore();
      }
      glow(0,-17,36+3*Math.sin(8*t),"#ff9a3488");
      box(-20,-6,40,6,"#554451");box(-20,-6,40,2,gold);
    }else if(id===1){
      for(const y of [-46,-21])box(-20,y,40,5,wood);
      for(let i=-1;i<=1;i++){
        g.save();g.translate(i*12,-40+Math.abs(i)*5);
        shape("M-3 1V-13H3V1Z","#603547",ink);
        shape("M-3 0H3V22L0 29L-3 22Z",i?"#b1d6db":"#71eeff",ink);
        box(-2,1,1,21,"#ffffff");box(-5,-3,10,4,gold);
        ellipse(0,-12,2.5,2.5,gold);g.restore();
      }
    }else{
      for(let j=0;j<3;j++){
        const y=-4-j*20;
        box(-20,y-17,40,17,"#462534");
        for(let i=-1;i<=1;i++){
          const x=i*12,c=["#79d1c5","#fa7160","#efc657","#b096fd"][((i+1)+j+Number(right))%4];
          if(id===4){
            box(x-2,y-14,4,7,c);box(x-3,y-15,6,2,"#d19359");
            ellipse(x,y-5,4,5,c);ellipse(x-1,y-7,1,1.5,cream);
          }else{
            box(x-4,y-12+i,9,12-i,c);box(x-3,y-10+i,2,9,cream);
            box(x-4,y-5,9,2,wood);
          }
        }
        box(-21,y,42,4,wood);box(-21,y,42,1,gold);
      }
      if(id===4&&right)glow(0,-25,33,"#81ffad40");
    }
    box(-22,0,44,4,wood);box(-22,0,44,1,"#efba71");
    g.restore();
  }
}

// As placas, folhas e punhos se movem com o corpo. A sombra fica no solo.
function mossGuardian(e){
  const rage=e.hp<=e.max/2, gem=rage?"#ff9a43":"#85f6be";
  const rock="#455962",light="#82958b",leaf=rage?"#c77232":"#518f47";
  const step=e.walking?Math.sin(t*9):0;
  const lift=e.wind>0?Math.min(1,(1-e.wind/e.delay)*1.6):0;
  const slam=clamp((e.impact72||0)/.16,0,1);
  const abalo=e.move72==="Abalo",gold=rage?"#ffd175":"#bcdf67";
  const reach=abalo?1.05:2.52;
  g.save();g.translate(e.x,e.y);
  ellipse(0,0,33,8,"#1c263185");
  for(const side of [-1,1]){
    g.save();g.scale(side,1);g.translate(0,Math.min(0,side*step*6));
    shape("M4 -20L19 -20L24 -5L20 0H5L2 -6Z",rock,ink,2);
    shape("M4 -9L20 -12L23 -5H4Z",light,ink);
    g.restore();
  }
  g.translate(0,Math.sin(t*3)*1.2+slam*5-lift*3);
  shape("M-23 -42L0 -52L23 -42L17 -15L0 -10L-17 -15Z",rock,ink,2);
  for(const s of [-1,1]){
    g.save();g.scale(s,1);
    shape("M13 -43L27 -48L37 -37L28 -26L16 -30Z",light,ink,2);
    shape("M13 -43L22 -53L34 -49L37 -38L28 -41L25 -37Z",leaf,ink);
    g.translate(27,-32);
    shape("M-8 -16Q-18 -28 -10 -35Q-3 -26 -8 -16M-6 -18Q3 -31 10 -25L-6 -18Z",gold,ink,1.4);
    g.rotate(-lift*reach+step*s*.22);
    if(lift)glow(2,17,13+lift*10,gem+"aa");
    shape("M-5 0L7 -3L12 14L-5 15Z",rock,ink,2);
    shape("M-9 11L9 7L16 16L12 26L-4 27L-12 21Z",rock,ink,2);
    shape("M-9 12L8 9L13 15L-6 18Z",light);
    shape("M-6 21L11 18M-1 17L0 23M6 16L7 22",null,gem,2);
    shape("M-9 12L-2 9L4 11L1 15L-4 14L-6 20Z",leaf,ink);
    g.restore();
  }
  shape("M-15 -46L-10 -63L9 -64L15 -47L8 -38H-8Z",light,ink,2);
  shape("M-16 -53Q-19 -63 -9 -64Q-5 -71 3 -66Q15 -69 16 -54L7 -57L2 -53L-6 -57Z",leaf,ink,1.6);
  shape("M-8 -63Q-16 -64 -16 -71Q-8 -71 -8 -63M3 -65Q4 -74 13 -72Q11 -65 3 -65",rage?"#ffc55a":"#b0d855",ink);
  shape("M-11 -51L0 -48L11 -51L7 -43H-7Z",ink);
  for(const s of [-1,1])ellipse(s*5,-47,2.6,1.5,gem,-s*.22);
  for(const side of [-1,1]){
    g.save();g.scale(side,1);g.rotate(side*.035*Math.sin(t*4));
    shape("M3 -41Q12 -42 16 -47L13 -32L10 -35L7 -28Z",leaf,ink,1.5);
    shape("M6 -41L10 -35L12 -42Z",gold);
    if(rage)shape("M10 -58L17 -72L19 -65L25 -69L18 -56Z",gold,ink,1.5);
    g.restore();
  }
  glow(0,-27,17+lift*9,gem+"94");
  g.translate(0,-27);g.rotate(lift*Math.PI/2);g.scale(1+lift*.26,1+lift*.26);g.translate(0,27);
  shape("M0 -37L9 -27L0 -16L-9 -27Z",gem,ink,1.6);
  shape("M0 -35V-27L-7 -26Z",cream);
  g.restore();
  tag(e.x,e.y-90,rage?"Ancião • Fúria":"Ancião de Musgo",cream);
  box(e.x-32,e.y-87,64,5,ink);
  box(e.x-31,e.y-86,62*e.hp/e.max,3,"#ff796b");
}
