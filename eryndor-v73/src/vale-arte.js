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
    if(z===5){paintSky62();return layer}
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
      crownHall(ice);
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
      trailHall67(ice);
      paintShelter60(ice);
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
        house(x,198,145,i===1,false);
        // Galeria entre as duas alas, com sacada na porta elevada.
        box(x-42,198,84,53,ink);box(x-39,202,78,46,"#bf7646");
        for(let j=-3;j<=3;j++)box(x+10*j-2,201,4,50,wood);
        box(x-40,196,80,7,wood);box(x-40,196,80,2,"#edbd80");
        for(let j=-4;j<=4;j++)box(x+8*j-1,184,3,13,wood);
        box(x-36,182,72,4,wood);box(x-36,182,72,1,cream);
      }
      house(x-62,282,98,i===1||i===2,false);house(x+61,282,98,i===1,false);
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
    asterRoad(w);
    asterLandmarks72();
    for(const x of [520,1470])gateway67(x,x===520);
    for(let x=0;x<w;x+=48)g.drawImage(x%5?canopies[R(9)]:blossoms,x-53,432+R(29),110,114);
    for(let i=0;i<570;i++)flower(R(w),406+R(31),pick(["#ff9aa1","#fff497","#edceff"]));
    for(let i=0;i<35;i++){
      if([2,5,7,11,16,17,22,24,27,31,33].includes(i))continue;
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
  if(p.vale.zone===1&&e.id>=4&&e.id<=6)return drawFair72(e);
  if(p.vale.zone===5)return vesperArt62(e);
  if((p.vale.zone===2||p.vale.zone===3)&&(e.id===1||e.id===3))return crownArt(e);
  if(e.id===0||e.id===2)return sentinelArt(e);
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
  if(e.id===1){
    shape("M-32 14L-22 -22L0 -38L22 -22L32 14L0 5Z","#327dad",ink);
    shape("M-20 -21L-25 -49L-9 -37L0 -57L10 -37L25 -49L20 -21Z","#9bfaff",ink);
    shape("M-14 -21H14L10 -1L0 9L-10 -1Z","#192849",ink);
    for(const d of [-1,1])ellipse(d*24,1,9,13,"#80daff",d*.5);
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
  const left72=clamp((p.vale.zone===5?skyCenter62():p.x)-vw/2,0,Math.max(0,valeLayer.width/2-vw));
  g.translate(-left72,-valeCamera60(cave));
  g.drawImage(valeLayer,0,0,valeLayer.width/2,560);
  if(cave&&p.vale.zone!==5)shelterDepth60();
  if(!cave){
    flowerBeds();
    drawMarketPeople();
    if(travelingShop())drawTrader(travelingShop());
    if(forestReady)campLight();else tag(campSite,270,"Acampamento",cream);
    // O portal pode sair parcialmente do quadro antes do nome.
    for(const x of [520,1470]){
      if(x<left72-26||x>left72+vw+26)continue;
      tag(clamp(x,left72+37,left72+vw-37),214,x===520?vaults[0]:vaults[1],cream);
    }
    for(let i=0;i<4;i++){
      const r=resident(i);
      hero(r.x,r.y,["#387e83","#426996","#77467a","#bb5a40"][i],"#814132",r.walk,false);
      gesture60(r);
      tag(r.x,r.y-46,r.name,cream);
    }
  }else if(p.vale.zone===5){
    drawSky62();
  }else{
    crownMotes();
    drawShelter60();
    tag(86,280,"Saída",cream);
    if(crownReady()){
      const col=p.vale.zone===2?"#82ecff":"#ffc656";
      g.save();g.translate(470,343);
      ellipse(0,0,33,13,ink);ellipse(0,-2,30,12,col);ellipse(0,-3,26,10,"#33304b");
      g.translate(0,-53+3*Math.sin(t*3));
      glow(0,0,31,col+"aa");
      shape("M-12 4L-16 -10L-6 -4L0 -16L6 -4L16 -10L12 4Z",col,ink,2);
      if(Math.abs(p.x-470)>60)tag(0,-26,tuned(crownId())?"Desperto":"Selo",cream);
      g.restore();
    }
  }
  for(const e of valeFoes)if(Math.abs(p.x-e.x)<vw+80)valeMonster(e);
  if(p.party)hero(ally.x,ally.y,people[1].c,people[1].h,walk,false);
  hero(p.x,p.y,blue,silver,walk,true);
  sentinelRim67();
  for(const f of fx){
    g.beginPath();g.arc(f.x,f.y,f.r*(1-f.life*2.7),t*10,t*10+5);
    g.strokeStyle=f.m?"#82faff":"#ffe28c";g.lineWidth=2;g.stroke();
  }
  g.restore();
  if(!cave&&dark()>0){
    g.fillStyle="rgba(16,26,68,"+dark()*.39+")";g.fillRect(0,0,vw,vh);
    if(forestReady)glow(campSite-45-clamp(p.x-vw/2,0,Math.max(0,3170-vw)),280-valeCamera60(cave),85,"rgba(255,151,48,"+dark()*.52+")");
  }
}

// Cada curva aproxima a estrada das portas e contorna o acampamento.
const asterBends=[[0,347],[164,338],[350,359],[519,339],[714,347],[905,371],
  [1135,337],[1305,363],[1472,338],[1652,349],[1828,371],[2000,352],[2378,352],
  [2506,364],[2658,339],[2810,368],[3000,341],[3170,351]];
function asterCenter(x){
  for(let i=1;i<asterBends.length;i++){
    const [right,y]=asterBends[i];
    if(x>right)continue;
    const [left,base]=asterBends[i-1],u=clamp((x-left)/(right-left),0,1);
    return base+(y-base)*u*u*(3-2*u);
  }
  return 351;
}
function asterRoad(w){
  g.save();
  g.lineJoin="round";
  for(const [width,c] of [[66,"#5347307a"],[62,"#a37443"],[59,"#cd9451"],[54,"#e3b87a"]]){
    g.beginPath();
    for(let x=-10;x<w+20;x+=5)g.lineTo(x,asterCenter(x)+Math.sin(x/16));
    g.strokeStyle=c;g.lineWidth=width;g.stroke();
  }
  for(let i=0;i<4200;i++){
    const x=R(w),offset=R(64)-32,y=asterCenter(x)+offset;
    ellipse(x,y,rand()*4,.4+rand(),Math.abs(offset)>25?"#80502647":pick(["#ffe5a5","#bf8c5166","#fff0bb99"]));
    if(i%17===0)stone(x,y,4,2,rand()-.5);
    if(i%6===0){
      const lip=asterCenter(x)+(i%12?1:-1)*(31+R(9));
      ellipse(x,lip,R(6)+1,1+rand(),pick(["#51643488","#a9be56","#c7cb6b"]));
      if(i%18===0)tuft(x,lip,2+rand()*2,grass);
    }
  }
  // Emenda curta, sem bloquear os ramais nem a travessia da caravana.
  g.translate(2190,352);
  g.beginPath();
  g.moveTo(-305,-26);g.bezierCurveTo(-247,-56,-168,-46,0,-50);
  g.bezierCurveTo(168,-46,247,-56,305,-26);
  g.lineTo(305,26);g.bezierCurveTo(247,56,168,46,0,50);
  g.bezierCurveTo(-168,46,-247,56,-305,26);g.closePath();
  g.strokeStyle="#795537";g.lineWidth=7;g.stroke();
  g.strokeStyle="#f2c688";g.lineWidth=4;g.stroke();g.clip();
  box(-310,-55,620,110,"#896453");
  for(let j=-5;j<=4;j++)for(let x=-333+(j%2)*11;x<312;x+=23){
    const y=j*11;
    box(x,y,22,10,pick(["#be967a","#c9a88c","#c99d7e","#b98e77","#d5ac8a"]));
    box(x+2,y,18,1,"#ffe8b76b");
    box(x+2,y+9,18,1,"#6444504f");
    ellipse(x+4+R(14),y+4+R(3),1+R(4),.8,"#7f5d592b");
  }
  for(const side of [-1,1]){
    const shadow=g.createLinearGradient(235*side,0,305*side,0);
    shadow.addColorStop(0,"#e4b67800");
    shadow.addColorStop(1,"#e4b678ac");
    box(side===1?235:-305,-55,70,110,shadow);
    for(let j=0;j<57;j++)ellipse(side*(274+R(32)),R(58)-29,1+R(3),1,"#ffe1ab69");
  }
  g.scale(1,.69);
  for(const [r,c] of [[57,"#755348"],[54,"#f7c576"],[51,"#614a53"],[48,"#736075"]])ellipse(0,0,r,r,c);
  shape("M-3 -38A38 38 0 1 0 36 9A33 33 0 0 1 -3 -38Z","#eec47e","#483844",2);
  shape("M19 -30L22 -19L32 -16L22 -13L19 -3L16 -13L6 -16L16 -19Z","#ffde94");
  for(let i=0;i<16;i++){
    g.rotate(Math.PI/8);
    ellipse(0,-45,1.6,1.5,"#dec293");
  }
  for(let i=0;i<87;i++)ellipse(R(68)-34,R(55)-27,1+R(3),1,"#58334a15");
  g.restore();
}

// Marcas incrustadas no próprio piso. Só são pintadas ao montar a região.
function trailHall67(ice){
  const x=ice?350:510,dir=ice?-1:1,light=ice?"#affbff":"#ffe692";
  g.save();
  g.translate(x,344);g.scale(1,dir);
  // Reflexos no degrau e no balcão. O caminho solar passa abaixo do selo.
  glow(0,80,106,ice?"#68eeff45":"#ffb14145");
  const path=ice?"M-219 0C-131 -4 -33 -54 0 87":"M-379 0C-229 -15 -75 20 0 87";
  g.lineCap="round";
  shape(path,null,"#17132a52",25);
  shape(path,null,ice?"#84d4e8a0":"#f0a851ac",22);
  shape(path,null,ice?"#243d56":"#552e42",19);
  g.save();
  g.lineCap="butt";g.setLineDash([1,8]);
  shape(path,null,ice?"#4e8e9b":"#975444",19);
  g.restore();
  // Os motivos seguem a tangente da curva e a orientação dos pés.
  const marks=ice?[[-204,-1,-.09],[-158,-7,-.14],[-109,-12,.03],[-65,-5,.38],[-31,19,.91],[-7,63,1.25]]:
    [[-364,-1,-.06],[-312,-3,0],[-258,-2,.06],[-204,5,.15],[-151,15,.26],[-98,32,.37],[-45,56,.54]];
  for(const [a,b,angle] of marks){
    g.save();g.translate(a,b);g.rotate(angle);
    if(ice){
      shape("M-11 0L-2 -6L10 0L-2 6Z","#5babc7",light);
      shape("M-2 -6L10 0H-2Z",light);
    }else{
      ellipse(-3,0,4,4,"#ffb94f");
      shape("M1 -6L8 0L1 6",null,light,2);
    }
    g.restore();
  }
  if(!ice)shape("M-8 77L0 84L8 77",null,light,2);
  glow(0,87,33,ice?"#8dfaff6d":"#ffad399c");
  g.restore();
}
function gateway67(x,ice){
  g.save();g.translate(x,254);
  const light=ice?"#b5ffff":"#ffe39b";
  // A luz das portas se estende pelos degraus até as pedras gastas da estrada.
  shape("M-27 31L27 31L46 72L-46 72Z",fade(0,31,0,44,light+"8a",light+"00"));
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    for(let j=0;j<3;j++){
      ellipse(12+j*6,60+j*6,12-j*2,2.7,"#8949397e",.1);
      ellipse(12+j*6,59+j*6,12-j*2,2.3,ice?"#b7cace":"#ffe0a6",.1);
    }
    g.translate(49,14);
    box(-6,3,12,21,ice?"#385475":"#8a423a");
    shape("M-4 4L0 15L4 4Z",light);
    glow(0,-9,30,ice?"#79eeffc2":"#ff8c35dc");
    if(ice){
      shape("M-9 0L-16 -23L-7 -18L-3 -37L5 -15L13 -23L8 0Z","#4b9ac8",ink,1.6);
      shape("M-9 0L-16 -23L-7 -18ZM-7 -18L-3 -37L0 -6ZM5 -15L13 -23L4 -4Z",light);
    }else{
      shape("M-9 -6Q-17 -13 -5 -34Q-7 -24 3 -19L9 -25Q17 -11 9 -6Z","#fa7236",ink);
      shape("M-6 -6Q-10 -12 -4 -22Q-3 -17 6 -8L5 -5Z",light);
      shape("M-15 -8H15L6 1H-6Z","#a34e36","#f3bc68",2);
    }
    g.restore();
  }
  glow(0,0,39,ice?"#60ecffab":"#ffae59b5");
  if(ice){
    shape("M0 -21L11 0L0 18L-11 0Z","#7ed5f3",ink,2);
    shape("M0 -21L-11 0L0 18L-4 0Z","#ffffff");
    shape("M0 -21L11 0L-4 0Z",light);
    shape("M11 0L0 18L3 0Z","#4379a0");
  }else{
    for(let j=0;j<12;j++){
      g.rotate(Math.PI/6);
      shape("M-3 -10L0 -21L3 -10Z",light,"#8c4038");
    }
    ellipse(0,0,10,10,"#ff9933");ellipse(0,0,7,7,light);
  }
  g.restore();
}
