function paintBruma(){
  const layer=document.createElement("canvas"),prior=g,oldSeed=seed;
  layer.width=2200;layer.height=1840;seed=3773;
  g=layer.getContext("2d");g.scale(2,2);
  try{
    box(0,0,1100,920,fade(0,0,0,210,"#66c6dd","#ffe8ae"));valeSky(1100);
    box(0,200,1100,720,fade(0,200,0,624,"#659349","#abcd68"));
    for(let i=0;i<1800;i++)ellipse(R(1100),220+R(700),5+R(40),3+R(13),pick(["#366a4528","#efef782a"]),-.25);
    for(let i=0;i<3000;i++)tuft(R(1100),225+R(695),3+rand()*3,grass);
    for(let i=0;i<135;i++){
      let x=R(1100),y=245+R(595);
      for(let j=0;j<5;j++)flower(x+R(25),y+R(14),pick(["#ffca68","#fff7ca","#ed819a"]));
    }
    const road=new Path2D("M-25 400H184 M184 346Q172 454 308 536C458 630 639 640 792 536Q929 454 916 346 M184 399C296 421 423 298 550 316S811 420 916 399 M550 242C591 430 488 500 550 706");
    g.lineCap="round";g.lineJoin="round";
    for(const [w,c] of [[49,"#52632f45"],[45,"#987044aa"],[41,"#c79c59"],[36,"#dcba78"]]){
      g.lineWidth=w;g.strokeStyle=c;g.stroke(road);
    }
    g.lineWidth=42;
    for(let i=0;i<10600;i++){
      const x=154+R(797),y=270+R(460);
      if(g.isPointInStroke(road,x*2,y*2))ellipse(x,y,1+rand()*3,.5+rand(),pick(["#fff1b788","#97644255","#ffdfa3aa"]));
    }
    for(let x=0;x<1150;x+=45)g.drawImage(canopies[R(9)],x-56,119+R(24),112,116);
    skyline73();
    for(const x of [184,916]){
      house(x,288,121,x===184,false);
      for(const d of [-1,1])house(x+d*54,345,91,x===184,false);
      fence(x-99,363,5);fence(x+39,363,5);
    }
    house(550,202,152,true,false);
    for(let j=0;j<7;j++)for(let x=414;x<680;x+=20)
      box(x+j%2*10,200+j*9,19,8,pick(["#968f98","#bdb0a0","#d4c5ad"]));
    for(let x=414;x<690;x+=19)box(x,188,13,13,"#f6debc");
    for(const x of [432,668,502,598]){
      g.save();g.translate(x,266);
      const h=x===432||x===668?120:93;
      box(-24,-h,48,h,ink);box(-22,-h,44,h-2,fade(-22,0,42,0,"#ffe4b4","#94899b"));
      for(let i=0;i<h;i+=12)box(-22,-h+i,44,1,"#48394555");
      for(const y of [-33,-67]){box(-5,y,10,17,ink);box(-3,y+3,5,12,"#ffc36d")}
      g.translate(0,-h);
      shape("M-32 0L0 -61L32 0Z","#334878",ink);
      shape("M-30 -1L0 -58L-6 -1Z","#568dc0");
      box(-31,-3,62,4,"#f0ba63");box(-1,-81,2,23,wood);
      shape("M0 -82L30 -76L0 -69Z","#ce3841",ink);g.restore();
    }
    shape("M524 266V223Q550 185 576 223V266Z","#ffdfa6",ink);
    shape("M530 266V226Q550 196 570 226V266Z","#29263e",ink);
    for(const x of [466,634]){
      g.save();g.translate(x,206);shape("M-11 0H11V34L0 46L-11 34Z","#ad3749","#ffdb87");
      shape("M0 8L6 18L0 29L-6 18Z","#ffd468");g.restore();
    }
    for(const [x,y] of [[320,312],[765,309],[387,506],[703,506],[95,598],[990,598],[332,743],[757,743]]){
      scenery(1,x-30,y-13,.78);scenery(2,x+37,y,.66,true);scenery(7,x,y+12,.6);
    }
    for(let y=286;y<895;y+=53)for(const x of [9,1091])g.drawImage(canopies[R(9)],x-56-(x===9&&y>=392&&y<=498?65:0),y-115,112,116);
    for(let y=805;y<995;y+=52)for(let x=0;x<1150;x+=47)g.drawImage(canopies[R(9)],x-56,y-65+R(20),112,116);
    for(const x of [49,70,91]){
      g.save();g.translate(x,400);
      shape("M6 -8L-5 0L6 8L6 3L2 0L6 -3Z","#925435","#fff2af");
      g.restore();
    }
    paintApproach69();
    return layer;
  }finally{g=prior;seed=oldSeed}
}
function drawBruma(){
  if(!valeLayer)valeLayer=paintBruma();
  g.save();g.translate(-clamp(p.x-vw/2,0,1100-vw),-clamp(p.y-vh*.6,0,920-vh));
  g.drawImage(valeLayer,0,0,1100,920);
  portalBruma73();
  tag(550,236,"Guilda da Coroa",cream);
  for(const id of [1,2])villageRoute73(id);
  drawPosts();
  drawVillage62();
  for(const e of valeFoes)valeMonster(e);
  drawCompany();
  if(p.party)hero(ally.x,ally.y,people[1].c,people[1].h,walk,false);
  hero(p.x,p.y,blue,silver,walk,true);
  sentinelRim67();
  for(const f of fx){
    g.beginPath();g.arc(f.x,f.y,f.r*(1-f.life*2.7),t*10,t*10+5);
    g.strokeStyle=f.m?"#82faff":"#ffe28c";g.lineWidth=2;g.stroke();
  }
  if(dark()>0){
    box(0,0,1100,920,"rgba(16,26,68,"+dark()*.39+")");
    for(const [x,y] of [[550,254],[184,333],[916,333],[p.x,p.y]])glow(x,y,73,"rgba(255,183,88,"+dark()*.43+")");
  }
  g.restore();drawWeather();
}

// Recortes de horizonte acima das casas. Nenhuma base na faixa de caminhada.
function skyline73(){
  g.save();g.lineJoin="round";
  for(const [x,y,k] of [[125,272,.9],[219,247,.84],[165,248,1.24]]){
    g.save();g.translate(x,y);g.scale(k,k);
    box(-5,-70,10,70,wood);
    for(let i=0;i<5;i++){
      g.save();g.translate(0,-88+i*18);g.scale(.61+i*.17,1);
      shape("M0 -39Q11 -12 34 0L11 -2L19 6L0 2L-19 6L-11 -2L-34 0Q-11 -12 0 -39Z","#175044",ink,2);
      shape("M0 -36Q-6 -11 -28 -2L-7 -7L-12 0L5 -8L23 -4L2 -20Z","#398359");
      shape("M0 -36L-4 -16L-17 -10Z","#a3c657");
      g.restore();
    }
    g.restore();
  }
  g.translate(926,149);
  shape("M-32 91L-15 -11H15L32 91Z","#f4bd79",ink,3);
  shape("M8 -9H15L32 91H22Z","#b96844");
  shape("M-24 -8L0 -32L24 -8Z","#c84930",ink,2);
  g.rotate(.63);
  for(let i=0;i<4;i++){
    g.rotate(Math.PI/2);
    shape("M0 0V-66H-16L-10 -19H0","#ffe5a0",ink,2);
    for(let j=0;j<4;j++)box(-11-j,-26-j*11,11+j,2,"#bd7545");
    box(-2,-65,4,66,wood);
  }
  ellipse(0,0,9,9,ink);ellipse(0,0,6,6,"#ffbc43");
  g.restore();
}
function crestBruma73(id,x,y,k,lit){
  g.save();g.translate(x,y);g.scale(k,k);
  const gold=lit?"#fff59f":"#d4b582";
  ellipse(0,0,14,14,ink);ellipse(0,0,12,12,gold);
  ellipse(0,0,10,10,id===1?"#13594d":"#a83b24");
  if(id===1)shape("M0 -9L6 -1H3L8 5H1V8H-1V5H-8L-3 -1H-6Z",lit?"#87ffcf":cream);
  else{
    ellipse(0,0,4,4,gold);
    for(let i=0;i<8;i++){g.rotate(Math.PI/4);shape("M-1.5 -5L0 -9L1.5 -5Z",gold)}
  }
  g.restore();
}
function villageRoute73(id){
  const west=id===1,x=west?184:916,lit=p.bruma.oath===id;
  const color=west?"#8affcb":"#ffe479",cloth=west?"#15665e":"#aa4126";
  g.save();g.translate(x,0);
  // Balizas de piso da Guilda até cada pousada. O juramento muda sem repintar o mapa.
  const dir=west?1:-1;
  for(const [u,y] of [[48,397],[87,390],[131,375],[175,356],[218,339],[262,325],[308,316]]){
    g.save();g.translate(dir*u,y);g.scale(dir,1);g.rotate(u>260?-.16:-.34);
    if(lit)glow(0,0,16,color+"be");
    shape("M-10 0L2 -6L9 -2L-1 5Z",lit?cloth:"#9b693e77","#ffeab1",1);
    if(lit)shape("M-6 0L2 -4L-1 0L3 2Z",color);
    g.restore();
  }
  for(const side of [-1,1]){
    g.save();g.translate(86*side,287);
    shape("M-12 -1H12V35L0 47L-12 35Z",cloth,ink,2);
    shape("M-10 26V34L0 43L10 34V26",null,lit?color:"#e6b867",2);
    box(-15,-2,30,4,wood);
    crestBruma73(id,0,15,.76,lit);
    g.restore();
  }
  if(lit){
    glow(0,238,52,color+"b5");
    shape("M-41 238L-13 232H13L41 238L18 242L24 248L0 243L-24 248L-18 242Z",color,ink,2);
  }
  crestBruma73(id,0,238,lit?1.36:1,lit);
  tag(0,320,(west?"Cedro":"Sol")+(lit?" ✓":""),lit?color:cream);
  tag(0,414,"Pousada",cream);
  g.restore();
}
function portalBruma73(){
  const wins=p.bruma.wins,open=(wins&3)===3;
  g.save();g.translate(550,729);
  // Primeiro degrau junto ao alcance da Câmara na aproximação pelo norte.
  for(let i=0;i<6;i++){
    const y=-99+i*13,x=-22+i*i*.84;
    g.save();g.translate(x,y);
    shape("M-19 0H19L22 6H-18Z",open?"#436c87":"#76687c","#493447",1);
    box(-18,0,37,1,"#fee199");
    shape("M-4 1L0 5L4 1Z",open?"#a5ffff":"#d9b78c");
    g.restore();
  }
  for(const [r,c] of [[69,ink],[66,"#d6a269"],[62,"#37314b"],[50,"#ebbd79"],[47,open?"#27729d":"#514961"]])
    ellipse(0,0,r,r*.38,c);
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12;
    ellipse(56*Math.cos(a),21*Math.sin(a),2,1.5,"#f4cd89");
  }
  if(open){
    glow(0,0,59,"#72ffffbe");
    shape("M-40 0L-7 -4L0 -14L7 -4L40 0L7 4L0 14L-7 4Z","#cdffff");
  }else{
    shape("M-6 -3V-7A6 6 0 0 1 6 -7V-3",null,cream,3);
    box(-9,-3,18,13,"#dcab73");box(-1,0,3,6,ink);
  }
  for(const id of [1,2]){
    const x=id===1?-56:56,lit=wins&id;
    if(lit)glow(x,-9,28,"#adffff");
    g.save();g.globalAlpha=lit?1:.6;crestBruma73(id,x,-9,1,lit);g.restore();
    tag(x,14,lit?"✓":"×",lit?"#b2fff5":cream);
  }
  tag(0,25,open?"Câmara de Vésper":"Câmara selada",cream);
  g.restore();
}
