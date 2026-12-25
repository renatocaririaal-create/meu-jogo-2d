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
    const road=new Path2D("M184 346Q172 454 308 536C458 630 639 640 792 536Q929 454 916 346 M184 399C296 421 423 298 550 316S811 420 916 399 M550 242C591 430 488 500 550 706");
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
    for(const x of [184,916]){
      house(x,288,121,x===184,false);
      for(const d of [-1,1])house(x+d*54,345,91,x===916,false);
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
    for(let y=286;y<895;y+=53)for(const x of [9,1091])g.drawImage(canopies[R(9)],x-56,y-115,112,116);
    for(let y=805;y<995;y+=52)for(let x=0;x<1150;x+=47)g.drawImage(canopies[R(9)],x-56,y-65+R(20),112,116);
    return layer;
  }finally{g=prior;seed=oldSeed}
}
function drawBruma(){
  if(!valeLayer)valeLayer=paintBruma();
  g.save();g.translate(-clamp(p.x-vw/2,0,1100-vw),-clamp(p.y-vh*.6,0,920-vh));
  g.drawImage(valeLayer,0,0,1100,920);
  const open=p.bruma.wins>=3;
  ellipse(550,736,60,22,ink);
  ellipse(550,734,52,17,open?"#6ce2ff":"#796782");
  glow(550,735,65,open?"#63faff9a":"#ff596b66");
  tag(550,752,open?"Câmara de Vésper":"Câmara selada",cream);
  tag(550,236,"Guilda da Coroa",cream);
  for(const x of [184,916]){
    const night=p.time>=20||p.time<6;
    tag(x,322,x===184?"Cedro":"Sol",cream);
    if(!night){
      const hunt=p.time>=15,y=382+(hunt?55:0);
      const u=x+34*Math.sin(t*.64);
      hero(u,y,"#387e83","#814132",true,false);
      tag(u,y-44,(x===184?"Ari":"Zel")+" · Nv. "+(1+Math.min(24,p.vale.days)),cream);
    }
    if(p.bruma.oath===(x===184?1:2))glow(x,325,75,"#ffcf6688");
  }
  for(const e of valeFoes)valeMonster(e);
  drawCompany();
  if(p.party)hero(ally.x,ally.y,people[1].c,people[1].h,walk,false);
  hero(p.x,p.y,blue,silver,walk,true);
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
