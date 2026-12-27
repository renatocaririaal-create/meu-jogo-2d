function weatherName(){
  const slot=Math.floor(p.time/3);
  return ["Chuva","Limpo","Limpo","Limpo","Chuva","Tempestade","Limpo","Limpo"][(slot+p.vale.days*3)%8];
}
function drawWeather(){
  const sky=weatherName();
  if(sky==="Limpo")return;
  const storm=sky==="Tempestade";
  g.save();
  g.globalAlpha=Math.min(1, (p.time%3)*7, (3-p.time%3)*7);
  g.fillStyle=storm?"#1729523b":"#28496019";
  g.fillRect(0,0,vw,vh);
  g.strokeStyle="#d0f3ff88";g.lineWidth=.75;g.beginPath();
  for(let j=0;j<(storm?186:90);j++){
    const x=(j*151+vw-(t*(storm?92:42))%vw)%vw,y=(j*53+t*(250+j%5*18))%vh;
    g.moveTo(x,y);g.lineTo(x-(storm?6:2),y+9+j%7);
  }
  g.stroke();
  if(storm&&t%9<.8&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    g.globalAlpha*=Math.sin(t%9*Math.PI/.8)*.45;
    glow(vw*.65,0,vh*.7,"#e2faff","#e2faff00");
    shape("M120 0L96 36L110 33L88 70",null,"#edfaff",1.6);
  }
  g.restore();
}
function paintVale(){
  const layer=document.createElement("canvas"),prior=g,oldSeed=seed;
  const z=p.vale.zone,cave=z>1,ice=z===2,w=cave?930:3170;
  seed=3748*z;
  layer.width=w*2;layer.height=1120;
  g=layer.getContext("2d");g.scale(2,2);
  try{
    if(cave){
      g.fillStyle=fade(0,0,0,560,ice?"#102640":"#301a31","#0c1427");
      g.fillRect(0,0,w,560);
      for(let y=216;y<464;y+=22)for(let x=-35;x<w;x+=42){
        box(x+y%4*10,y,41,21,ice?pick(["#345265","#29465c","#335569"]):pick(["#583641","#674049","#70484b"]));
        box(x+y%4*10,y,40,1,"#fff7d830");
      }
      for(let x=0;x<w;x+=14){
        const h=24+R(100);
        g.save();g.translate(x,228+R(15));
        shape("M-22 6L-14 -"+h+"L4 -"+(h+25)+"L23 -9L14 8Z",ice?"#193652":"#482439",ink);
        g.restore();
      }
      for(let x=45;x<w;x+=132){
        const c=ice?"#77f7ff":"#ff9932";
        glow(x,214,85,c+"68");
        g.save();g.translate(x,230);
        shape("M0 3L-11 -28L0 -52L12 -30Z",c,ink);
        shape("M0 0L0 -50L11 -29Z",ice?"#436db3":"#c53937");
        shape("M-10 -28L0 -49L-3 -26Z","#fff9db");g.restore();
        glow(x,466,58,c+"44");
      }
      // Ladrilhos gastos e o selo de cada guardião.
      for(let i=0;i<1500;i++)ellipse(R(w),240+R(210),rand()*3,.6, pick(["#ffdbba17","#13182924"]));
      g.save();g.translate(690,344);g.scale(1,.72);
      g.strokeStyle=ice?"#75eaff61":"#ffb75066";
      for(const radius of [82,88,100]){
        g.lineWidth=radius===88?3:1;
        g.beginPath();g.arc(0,0,radius,0,Math.PI*2);g.stroke();
      }
      for(let i=0;i<12;i++){
        g.rotate(Math.PI/6);
        shape("M0 78L-5 62L0 47L5 62Z",ice?"#8efaff46":"#ffa33859");
        box(-2,92,4,4,cream);
      }
      g.restore();
      for(let i=0;i<650;i++)ellipse(R(w),452+R(65),2+R(17),4+R(11),pick(["#10182d","#213045","#19233a"]));
      return layer;
    }
    g.fillStyle=fade(0,0,0,210,"#6bc9de","#ffe6ac");g.fillRect(0,0,w,560);
    valeSky(w);
    g.fillStyle=fade(0,210,0,325,"#59764a","#b4c963");g.fillRect(0,210,w,350);
    for(let i=0;i<8700;i++)ellipse(R(w),210+R(335),1+R(6),.7+rand(),pick(["#f6db7d60","#34643e45","#f6ee9844"]),-.4);
    for(let i=0;i<1050;i++)tuft(R(w),236+R(286),3+rand()*3,grass);
    for(let x=0;x<w+45;x+=46)g.drawImage(canopies[R(9)],x-56,143+R(30),112,116);
    for(let i=0;i<18;i++)scenery(i%3,27+i*115,254+12*Math.sin(i),.78+.09*Math.cos(i),i%2);
    for(const x of [13,318,407,854,1031,1313,1840,1940])
      scenery(x%3,x,289,1.05,x%2);
    for(let i=0;i<4;i++){
      const x=160+i*500;
      if(i%2){
        for(const side of [-1,1]){
          g.save();g.translate(x+side*122,270);
          box(-23,-107,46,107,"#b98e77");box(-18,-107,27,107,"#f3d0a3");
          shape("M-32 -105L0 -170L32 -105Z",i===1?"#344b83":"#af4036",ink);
          box(-2,-186,3,21,wood);
          shape("M0 -186L28 -180L0 -173Z","#f8bb48",ink);
          for(let y=-89;y<-20;y+=30)box(-4,y,8,17,"#342943");
          g.restore();
        }
        house(x,227,145,i===1,false);
      }
      house(x-62,277,99,i===1||i===2,false);house(x+57,285,105,i===1,false);
      for(let j=0;j<66;j++)flower(x-116+R(227),289+R(16),pick(["#ffb963","#fff7ca","#ed6f97"]));
    }
    for(let i=0;i<4;i++){
      const x=160+500*i;
      scenery(7,x-108,309,.62);
      scenery(5,x+104,304,.67,true);
      scenery(7,x+5,300,.54,true);
    }
    scenery(3,campSite,298);
    for(const x of [520,1470]){
      ellipse(x,282,57,75,"#303448");
      ellipse(x,282,41,60,x===520?"#407b96":"#923f38");
      ellipse(x,289,34,52,"#101625");
      glow(x,292,55,x===520?"#4fe6ffc9":"#ffa442bf");
      for(let i=0;i<13;i++){
        g.save();g.translate(x,280);g.scale(1,1.35);
        g.rotate((i-6)*Math.PI/13);g.translate(0,-49);
        shape("M-6 -7L6 -7L5 6H-5Z",i%2?"#687686":"#8292a1",ink);
        box(-4,-6,8,1,"#dfddd0");g.restore();
      }
      for(const side of [-1,1]){
        box(x+side*49-8,272,16,23,"#607180");
        box(x+side*49-10,268,20,6,"#a7aaac");
      }
      box(x-59,293,118,18,"#c0afa0");
      for(let j=0;j<3;j++)box(x-59,296+6*j,118,2,"#62505c");
    }
    for(let i=0;i<6;i++){
      const x=[363,820,1050,1302,1380,1850][i];
      if(Math.abs(x-1470)<90)continue;
      g.save();g.translate(x,305);
      box(-3,-37,6,39,wood);box(-2,-37,2,37,"#c98a4c");
      shape("M-21 -36H16L24 -29L16 -22H-21Z","#754631",ink);
      shape("M-12 -29H13L9 -33M13 -29L9 -25",null,cream,1.5);
      g.restore();
    }
    paintFair();
    for(const [width,c] of [[64,"#846a38"],[59,"#bc8e50"],[54,"#e5be7e"]]){
      g.beginPath();
      for(let x=-15;x<w+25;x+=5)g.lineTo(x,352+7*Math.sin(x/112)+Math.sin(x/13));
      g.strokeStyle=c;g.lineWidth=width;g.stroke();
    }
    for(let i=0;i<4400;i++){
      const x=R(w),y=352+7*Math.sin(x/112)+R(50)-25;
      ellipse(x,y,rand()*4,.4+rand(),pick(["#ffe5a5","#c48d5966","#fff0bb99"]));
      if(i%14===0)stone(x,y,4,2,rand()-.5);
    }
    for(let x=0;x<w;x+=48)g.drawImage(x%5?canopies[R(9)]:blossoms,x-53,432+R(29),110,114);
    for(let i=0;i<570;i++)flower(R(w),406+R(31),pick(["#ff9aa1","#fff497","#edceff"]));
    for(let i=0;i<35;i++){
      const x=38+i*90+26*Math.sin(i*2.1);
      scenery(4+Math.floor(2+1.98*Math.cos(13*i)),x,443+11*Math.sin(i*4),.52+.17*Math.sin(i),i%2);
    }
    for(let x=0;x<w;x+=116)scenery((x/116)%3,x,563,.89,x%232);
    for(const x of [312,445,796,1288,1401,1550,1812,1918])
      scenery(4+x%4,x,312,.48,x%2);
    if(p.vale.letter===3)tag(218,236,"Escola",cream);
    if(p.vale.route===1){ellipse(320,294,36,14,"#496477");ellipse(320,291,32,10,"#5fe0ee");glow(320,285,33,"#adfaff");}
    if(p.vale.route===2)glow(1715,267,60,"#ff9136");
    return layer;
  }finally{g=prior;seed=oldSeed}
}
function valeMonster(e){
  if(e.wind>0){
    if(e.line??(e.id===3))box(0,e.ty-28,930,56,"#ff503b91");
    else ellipse(e.tx,e.ty,e.radius,e.radius,"#fe454775");
  }
  if(e.id===6)return mossGuardian(e);
  if(e.id>=4&&marketLoaded)return fairMonster(e);
  g.save();g.translate(e.x,e.y);
  ellipse(0,0,19,5,shade);
  const bob=Math.sin(t*6)*2;
  g.translate(0,bob-15);
  if(e.id===0){
    for(const d of [-1,1]){
      g.save();g.scale(d,1);g.rotate(bob*.19);
      shape("M3 3Q17 -22 34 -11Q28 -7 30 4Q20 0 18 10L6 6Z","#8273d1",ink);g.restore();
    }
    shape("M-12 -18L-3 -10L3 -10L12 -18L10 6L0 13L-10 6Z","#49365f",ink);
  }else if(e.id===1){
    shape("M-32 14L-22 -22L0 -38L22 -22L32 14L0 5Z","#327dad",ink);
    shape("M-20 -21L-25 -49L-9 -37L0 -57L10 -37L25 -49L20 -21Z","#9bfaff",ink);
    shape("M-14 -21H14L10 -1L0 9L-10 -1Z","#192849",ink);
    for(const d of [-1,1])ellipse(d*24,1,9,13,"#80daff",d*.5);
  }else if(e.id===2){
    for(let j=0;j<9;j++)ellipse(-15*Math.sin(j*.5),-j*4,6,5,j===8?"#ffdc4a":"#b44937");
    for(const d of [-1,1]){
      ellipse(17*d,3,10,8,"#f47136");
      for(let k=0;k<3;k++)ellipse(d*12,k*5,9,2,"#662639",d*.55);
    }
    ellipse(0,3,12,12,"#713148");
  }else{
    ellipse(0,9,32,10,"#aa4332");
    shape("M8 11Q-35 6 -19 -30L0 -50L19 -30Q4 -16 8 11Z","#e6702d",ink);
    shape("M0 8L-29 -29L-13 -25L0 -41L13 -25L29 -29Z","#ffce59",ink);
    shape("M-16 -18L0 -28L16 -18L9 3L0 8L-9 3Z","#81273a",ink);
  }
  for(const d of [-1,1])ellipse(5*d,-3,2.3,3.4,e.id<2?"#adffff":"#ffeb83");
  g.restore();
  const y=e.y-(e.id%2?86:55);
  tag(e.x,y,e.name,cream);box(e.x-24,y+4,48,4,ink);box(e.x-24,y+4,48*e.hp/e.max,4,"#ff796b");
}
function drawVale(){
  if(p.vale.zone>=8)return drawRidge();
  if(p.vale.zone===7)return drawRoad();
  if(p.vale.zone===6)return drawWatch();
  if(p.vale.zone===4)return drawBruma();
  if(!valeLayer)valeLayer=paintVale();
  const cave=p.vale.zone>1;
  g.save();
  g.fillStyle="#132638";g.fillRect(0,0,vw,vh);
  g.translate(-clamp(p.x-vw/2,0,Math.max(0,valeLayer.width/2-vw)), -clamp(p.y-vh*.62,0,Math.max(0,560-vh)));
  g.drawImage(valeLayer,0,0,valeLayer.width/2,560);
  if(!cave){
    drawMarketPeople();
    if(travelingShop())drawTrader(travelingShop());
    if(forestReady)campLight();else tag(campSite,270,"Acampamento",cream);
    for(const x of [520,1470])tag(x,214,x===520?vaults[0]:vaults[1],cream);
    for(let i=0;i<4;i++){
      const r=resident(i);
      hero(r.x,r.y,["#387e83","#426996","#77467a","#bb5a40"][i],"#814132",r.walk,false);
      tag(r.x,r.y-46,r.name,cream);
    }
  }else tag(86,280,"← Saída");
  for(const e of valeFoes)if(Math.abs(p.x-e.x)<vw+80)valeMonster(e);
  if(p.party)hero(ally.x,ally.y,people[1].c,people[1].h,walk,false);
  hero(p.x,p.y,blue,silver,walk,true);
  for(const f of fx){
    g.beginPath();g.arc(f.x,f.y,f.r*(1-f.life*2.7),t*10,t*10+5);
    g.strokeStyle=f.m?"#82faff":"#ffe28c";g.lineWidth=2;g.stroke();
  }
  g.restore();
  if(!cave&&dark()>0){
    g.fillStyle="rgba(16,26,68,"+dark()*.39+")";g.fillRect(0,0,vw,vh);
    if(forestReady)glow(campSite-45-clamp(p.x-vw/2,0,Math.max(0,3170-vw)),280-clamp(p.y-vh*.62,0,Math.max(0,560-vh)),85,"rgba(255,151,48,"+dark()*.52+")");
  }
}
