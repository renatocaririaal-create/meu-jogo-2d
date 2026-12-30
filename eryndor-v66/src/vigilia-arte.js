function paintWatch(){
  const layer=document.createElement("canvas"),prior=g,oldSeed=seed;
  layer.width=2200;layer.height=1800;seed=7192;
  g=layer.getContext("2d");g.scale(2,2);
  try{
    box(0,0,1100,900,fade(0,80,0,760,"#357154","#acc762"));
    for(let i=0;i<2500;i++)ellipse(R(1100),R(900),9+R(38),3+R(10),pick(["#fbe06729","#214b4133"]),-.38);
    for(let i=0;i<2800;i++)tuft(R(1100),R(900),3+rand()*3,grass);
    const road=new Path2D("M178 580 C261 552 351 410 529 437 S793 512 903 477 M529 437 Q488 320 550 227 M178 580 Q136 296 550 227 Q889 233 903 477 Q862 578 702 614 C523 642 330 624 178 580");
    g.lineCap="round";
    for(const [w,c] of [[42,"#395c3b55"],[38,"#ae864e"],[35,"#cfaa68"],[30,"#dbb979"]]){
      g.lineWidth=w;g.strokeStyle=c;g.stroke(road);
    }
    for(let i=0;i<16000;i++){
      const x=R(1100),y=R(750);
      if(g.isPointInStroke(road,x*2,y*2))ellipse(x,y,1+rand()*2,.6+rand(),pick(["#ffeda691","#9b703956"]));
      else if(i%90===0)for(let j=0;j<6;j++)flower(x+R(21),y+R(10),pick(["#ffd375","#fff3e0","#c99aff"]));
    }
    // O solo fica sob as copas sem deslocar nenhuma árvore da camada antiga.
    const pineSeed=seed;
    pineGround66();
    seed=pineSeed;
    for(let y=35;y<210;y+=48)for(let x=0;x<1150;x+=43)g.drawImage(canopies[R(9)],x-56,y-116+R(18),112,116);
    for(let y=245;y<858;y+=43)for(const x of [18,1082])g.drawImage(canopies[R(9)],x-56,y-116,112,116);
    for(let y=806;y<1010;y+=47)for(let x=0;x<1150;x+=44)g.drawImage(canopies[R(9)],x-64+R(17),y-117+R(38),112,116);
    for(const [x,y] of [[136,290],[322,257],[756,241],[944,300],[361,405],[691,390],[309,721],[617,759],[899,684],[110,481]]){
      scenery(1,x-25,y-22,.84);scenery(2,x+23,y,.67,true);scenery(7,x,y+7,.64);
    }
    for(let i=0;i<95;i++){
      const x=425+R(251),y=R(166);
      ellipse(x,y,19+R(16),14+R(14),pick(["#3c5662","#536e74","#687b7a"]));
      ellipse(x-4,y-11,20,5,"#8aaa66");
    }
    ellipse(550,172,136,37,"#516a62");ellipse(550,172,130,34,"#308a9b");ellipse(550,166,96,25,"#50bfca");
    for(let j=0;j<46;j++){
      const x=550+(j%2?1:-1)*(52+R(69)),y=R(145);
      ellipse(x,y,13+R(10),8+R(6),"#264d5255");
      ellipse(x,y-3,14,8,"#638578");
      ellipse(x-3,y-8,10,3,"#a0b55e");
    }
    for(let j=0;j<44;j++)box(510+R(82),0,3+R(8),163,pick(["#81e9f9","#4cbbd8","#cbfcff"]));
    for(let i=0;i<70;i++)ellipse(478+R(149),153+R(18),4+R(14),2+R(5),"#dcffff83");
    scenery(3,489,410,.83);
    for(let j=0;j<58;j++){
      const x=117+R(124),y=516+R(37);
      ellipse(x,y,3+R(8),3+R(5),"#5b5551");ellipse(x,y-2,5,3,"#b09c86");
    }
    for(const x of [132,210]){
      for(let j=0;j<(x===132?10:5);j++){
        box(x-18,549-j*10,36,10,ink);box(x-17,549-j*10,34,9,j%2?"#968b88":"#b8ac97");
        box(x-8+j%2*12,549-j*10,1,9,"#5a5152");
      }
      const top=x===132?458:508;
      for(const d of [-1,1]){box(x+d*12-6,top-9,12,10,ink);box(x+d*12-5,top-8,10,8,"#cab8a0")}
      box(x-6,top+9,12,23,"#423e42");ellipse(x,top+10,6,6,"#423e42");
      for(let j=0;j<35;j++)ellipse(x-13+R(12),top+R(28),3,2,pick(["#5a843f","#8ca54a","#9bb153"]));
      scenery(7,x,565,.48);
    }
    for(const x of [862,944]){
      box(x-6,358,12,90,wood);box(x-4,358,5,87,"#d45134");
      box(x-10,433,20,16,ink);box(x-8,434,16,14,"#a48f7a");
    }
    box(842,375,122,6,"#982e2a");box(836,356,134,10,"#bf4933");
    shape("M823 341Q902 356 982 341L973 355Q903 365 833 355Z","#294356",ink);
    for(const x of [872,934]){ellipse(x,395,7,11,"#ffac47");box(x-5,383,10,3,wood);box(x-5,403,10,3,wood)}
    pineShrine66();
    return layer;
  }finally{g=prior;seed=oldSeed}
}
function drawWatch(){
  if(!valeLayer)valeLayer=paintWatch();
  g.save();g.translate(-clamp(p.x-vw/2,0,1100-vw),-clamp(p.y-vh*.59,0,900-vh));
  g.drawImage(valeLayer,0,0,1100,900);
  for(let j=0;j<58;j++){
    box(513+(j*31)%77,(j*57+t*152)%143,1,7+j%9,"#ffffffaa");
    ellipse(482+(j*43)%137,165+9*Math.sin(t*3+j),5,2,"#ecffff8a");
  }
  for(const [i,a] of landmarks.entries()){
    if(i===3)continue;
    const on=p.watch.marks&(1<<i);
    g.save();g.translate(a.x,a.y-21);
    ellipse(0,0,19,5,shade);box(-13,-6,26,7,ink);box(-10,-9,20,6,"#96857e");
    g.translate(0,-23+2*Math.sin(3*t+i));
    glow(0,0,24,on?"#87fff8":"#ffe28999");
    shape("M0 -16L9 0L0 14L-9 0Z",on?"#36c8da":"#c99855",ink);
    shape("M0 -14L0 10L-7 0Z",on?"#d5ffff":"#ffedbc");
    g.restore();
    if(!scouts.some(h=>Math.abs(h.x-a.x)<59&&Math.abs(h.y-a.y+22)<21))
      tag(a.x,a.y-70,a.name+(on?" ✓":""),cream);
  }
  const sprites=[];
  drawResinTrail();
  drawTrack59();
  if(tusk){drawTuskMark(tusk);sprites.push({y:tusk.y,draw:()=>drawTusk(tusk)})}
  drawCompany(sprites);
  if(p.party)sprites.push({y:ally.y,draw:()=>hero(ally.x,ally.y,people[1].c,people[1].h,walk,false)});
  sprites.push({y:p.y,draw:()=>hero(p.x,p.y,blue,silver,walk,true)});
  sprites.sort((a,b)=>a.y-b.y).forEach(o=>o.draw());
  for(const f of fx)ellipse(f.x,f.y,f.r*(1-f.life*2.7),f.r*(1-f.life*2.7),"#b4ffff44");
  if(dark()>0)box(0,0,1100,900,"rgba(16,26,68,"+dark()*.4+")");
  pineLights66();
  glow(453,394,41+3*Math.sin(t*6),"#ffb13488");
  for(let j=0;j<46;j++)ellipse(70+j*137%960+9*Math.sin(j+t),255+j*59%413+6*Math.cos(t+j),1.4,1,"#fff7adbb");
  g.restore();drawWeather();
}
// As variantes do piso usam a semente da camada local depois da geração original.
function pineGround66(){
  g.save();
  // Trilha estreita dos patrulheiros entre a tenda e a clareira.
  const track="M489 438C495 510 620 496 607 610";
  for(const [w,color] of [[23,"#635a3055"],[19,"#ac9452"],[14,"#caae65"],[9,"#dabc75"]])
    shape(track,null,color,w);
  for(let i=0;i<100;i++){
    const a=rand(),b=1-a;
    const x=489*b*b*b+3*495*b*b*a+3*620*b*a*a+607*a*a*a;
    const y=438*b*b*b+3*510*b*b*a+3*496*b*a*a+610*a*a*a;
    ellipse(x-9+R(18),y-4+R(8),.6+rand()*2,1,pick(["#85653899","#eacb7e","#fff1bd65"]),.5);
  }
  // Solos revolvidos e marcas das presas acompanham o arco entre os troncos.
  shape("M390 618Q415 563 519 573Q647 536 711 562Q794 575 775 616Q755 675 596 670Q425 694 390 618",fade(585,555,0,133,"#bba9549a","#ce9b57a8"));
  for(let j=0;j<440;j++){
    const x=583+rand()*374-187,y=614+rand()*108-54;
    const d=((x-583)/191)**2+((y-614)/54)**2;
    if(d>1.18)continue;
    ellipse(x,y,2+R(12),.7+rand()*2,pick(["#7a552829","#ffe3a044","#bd774431"]),-.15);
    if(d>.85&&j%3===0)tuft(x,y,4+rand()*4,grass);
  }
  for(const [x,y] of [[442,590],[684,575],[721,640],[513,657]]){
    g.save();g.translate(x,y);g.rotate(-.21);
    for(let k=0;k<3;k++){
      shape("M0 0Q17 1 32 -4L4 3Z","#785134a3");
      shape("M4 3Q16 2 30 -3",null,"#fce098c9",1);
      g.translate(3,5);
    }
    g.restore();
  }
  g.restore();
}
function pineShrine66(){
  g.save();
  // Cordão trançado e pingentes do santuário.
  shape("M861 379Q903 406 945 379",null,"#643323",4);
  shape("M861 378Q903 405 945 378",null,"#edbd60",2);
  for(let j=-2;j<=2;j++){
    const x=903+12*j,y=391-1.11*j*j;
    box(x-1,y,2,6,wood);
    ellipse(x,y+5,2.5,2.5,"#ffda85");
    shape('M'+x+' '+(y+7)+'l4 7 -4 -1 -4 1Z','#ba452d');
  }
  shape("M823 341Q902 356 982 341",null,"#efb652",2);
  for(let i=0;i<15;i++){
    const x=835+i*9.6,y=349-.0011*(x-903)**2;
    shape('M'+x+' '+y+'l-1 9',null,"#719196",1);
  }
  // Uma brasa por marco na entrada do acampamento.
  for(const [x,y] of [[508,405],[534,416],[546,438]]){
    ellipse(x,y,7,3,shade);ellipse(x,y-3,6,4,"#625248");ellipse(x-1,y-4,5,3,"#b9ab88");
  }
  g.restore();
}
function pineLights66(){
  if(p.x>690){
    for(const x of [872,934])glow(x,396,18+Math.sin(t*4+x)*2,p.watch.marks&2?"#6ffffcaa":"#ffb43bb0");
  }
  if(Math.abs(p.x-520)<200&&Math.abs(p.y-425)<200){
    let i=0;
    for(const [x,y] of [[508,405],[534,416],[546,438]]){
      const lit=p.watch.marks&(1<<i++);
      if(lit)glow(x-1,y-6,10,"#4bf9f7bc");
      ellipse(x-1,y-6,2.6,2,lit?"#98fffa":"#573a33");
    }
  }
}
