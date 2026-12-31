function paintRidge(){
  const layer=document.createElement("canvas"),prior=g,oldSeed=seed,z=p.vale.zone;
  layer.width=2800;layer.height=2000;seed=877;
  g=layer.getContext("2d");g.scale(2,2);
  try{
    if(z!==8){
      const hall=z===10;
      box(0,0,1400,1000,hall?"#222137":"#111628");
      for(let y=179;y<565;y+=23)for(let x=234;x<847;x+=38)
        box(x+(y%2)*19,y,37,22,pick(hall?["#656583","#737492","#7a7897"]:["#32384d","#2a3048","#242943"]));
      if(hall){
        box(480,185,140,380,"#ffc371");box(484,185,132,380,"#8d2143");
        for(let y=210;y<530;y+=45)for(let x of [497,603])ellipse(x,y,4,6,"#d99a64");
        box(513,98,74,131,"#e7a543");box(520,108,60,104,"#bd3641");
        shape("M515 102L507 70L534 86L550 56L566 86L593 70L585 102Z","#ffdd66",ink);
        paintRack();
        paintHall69();
        for(const x of [335])for(let j=0;j<5;j++){
          box(x-56,130+j*19,112,19,wood);
          for(let k=0;k<12;k++)box(x-53+k*9,132+j*19,8,14,pick(["#875165","#58908a","#e4ab61"]));
        }
      }else{
        for(let i=0;i<340;i++)ellipse(214+R(686),R(188),12+R(26),16+R(24),pick(["#192d46","#393c58","#414662"]));
        silkFloor();
        prismWalk68();
        box(766,306,49,33,wood);box(768,318,45,5,"#ffd472");box(787,314,7,13,"#ffc456");
      }
      for(const x of [258,432,668,842])for(const y of [205,548]){
        box(x-13,y-78,26,79,"#434157");box(x-8,y-77,9,77,"#938799");
        box(x-19,y-84,38,12,"#ba9b76");glow(x,y-42,60,hall?"#ffb23e88":"#62f4ff88");
        ellipse(x,y-42,5,11,hall?"#ffe37e":"#76fffd");
      }
      return layer;
    }
    box(0,0,1400,1000,fade(0,0,1430,670,"#468057","#b1bf62"));
    for(let i=0;i<3500;i++)ellipse(R(1400),R(980),5+R(34),4+R(10),pick(["#42644437","#f9e68035"]),-.35);
    for(let i=0;i<2600;i++)tuft(R(1400),R(990),3+rand()*4,grass);
    for(let x=0;x<1500;x+=55){
      const top=R(80);
      g.save();g.translate(x,top);
      shape("M-108 118L0 -47L115 118Z","#536577");
      shape("M0 -47L115 118L14 84Z","#334557");
      shape("M-41 16L0 -47L39 10L13 -1L-5 23L-14 0Z","#d8ece8");g.restore();
    }
    for(let x=0;x<1460;x+=41)g.drawImage(canopies[R(9)],x-56,42+R(18),112,116);
    for(let x=0;x<1470;x+=48)g.drawImage(canopies[R(9)],x-56,855+R(24),112,116);
    const road=new Path2D("M550 102Q557 320 570 387Q618 527 902 509Q1142 479 1230 710 M226 410Q422 361 570 387 M1130 264Q1032 381 1064 512");
    for(const [w,c] of [[58,"#976b42"],[54,"#c99c60"],[48,"#dbbc80"]]){
      g.lineWidth=w;g.strokeStyle=c;g.stroke(road);
    }
    for(let i=0;i<12500;i++){
      const x=R(1300),y=R(790);
      if(g.isPointInStroke(road,x*2,y*2))ellipse(x,y,1+R(4),.7+rand(),pick(["#ffeca779","#a5755155"]));
    }
    box(847,0,94,1000,fade(845,0,100,0,"#46a6af","#236f97"));
    for(let y=0;y<1000;y+=6)for(const x of [846,941])ellipse(x+R(7)-4,y,6+R(6),6,pick(["#987652","#d6ad78","#eec68f"]));
    for(let i=0;i<25;i++)box(838+i*5,474,4.9,70,pick(["#b07240","#d7995b","#dfa763"]));
    fence(838,478,10);fence(838,545,10);
    for(let i=0;i<28;i++)box(853+R(78),0,4+R(5),174,pick(["#70cdd5","#a4eeff","#fffced"]));
    for(const [x,y] of [[137,239],[332,253],[480,232],[733,210],[106,544],[219,576],[381,581],[513,630],[614,739],[740,666],[116,811],[269,793],[1045,691],[1281,353],[1253,251]]){
      scenery(x%3,x-28,y,.88);scenery(2,x+42,y+21,.78,true);scenery(7,x,y+22,.7);
    }
    for(let i=0;i<24;i++)g.drawImage(canopies[i%9],R(93)-49,130+i*29,112,116);
    // Caldeira de basalto. A borda acompanha o terreno em vez de cobrir toda a estrada.
    g.save();g.translate(1220,720);
    g.beginPath();
    for(let i=0;i<100;i++){
      const a=i*.062832,r=1+.06*Math.sin(a*7)+.035*Math.cos(a*19);
      g.lineTo(157*r*Math.cos(a),152*r*Math.sin(a));
    }
    g.closePath();g.fillStyle="#492d39";g.fill();g.save();g.clip();
    for(let row=-9;row<=9;row++)for(let col=-6;col<=6;col++){
      g.save();g.translate(col*34+row%2*17,row*19);
      shape("M-16 -5L0 -13L16 -5V6L0 12L-16 6Z",pick(["#645364","#564557","#75555a","#654750"]));
      shape("M-16 -4L0 -12L16 -5",null,"#ffa48344",1);
      g.restore();
    }
    for(let i=0;i<850;i++)ellipse(R(322)-161,R(312)-156,1+R(3),.7,pick(["#ffd6a122","#2b1d3444"]));
    for(let i=0;i<7;i++){
      g.rotate(.9);
      const crack="M-7 176L1 143L-8 129L9 108L-1 91L5 75";
      shape(crack,null,"#532235",6);shape(crack,null,"#e46137",3);shape(crack,null,"#ffc65c",1);
      glow(0,120,38,"#ff631f37");
    }
    g.restore();
    for(let i=0;i<39;i++){
      const a=i*2.4;
      stone(150*Math.cos(a),145*Math.sin(a),7+R(9),5+R(5),a);
    }
    g.restore();
    scenery(2,407,315,.58);
    for(let j=0;j<6;j++){
      const x=247+j*37,y=708+16*Math.sin(j*.76);
      for(const side of [-1,1])g.drawImage(canopies[(j+3)%9],x-45+(side===-1&&j>2?-185:0),y+(side===1?128:-85)-89,90,91);
      ellipse(x,y,4,1.8,"#fae7a596");
    }
    box(604,397,61,18,wood);box(600,392,68,9,"#cd8844");box(616,384,25,9,"#303445");
    ellipse(195,658,57,49,"#5b5963");ellipse(195,663,38,42,"#1b2136");
    scenery(1,127,690,.72);scenery(7,226,703,.67);
    silkTrail68();
    waySign(595,203,"↑ Elden");waySign(798,498,"Ponte →");
    return layer;
  }finally{g=prior;seed=oldSeed}
}
function ridgeMonster(e){
  const id=e.id,h=id===5?78:48;
  if(id===3&&e.wind>0)spiderMark68(e);
  else if(e.wind>0){
    for(const a of e.flames||[]){
      ellipse(a.x,a.y,34,34,"#b52b3299");
      ellipse(a.x,a.y,34*(1-e.wind/e.delay),34*(1-e.wind/e.delay),"#ff9c3788");
      glow(a.x,a.y,15,"#ffdf5cbb");
    }
    ellipse(e.mark.x,e.mark.y,e.radius,e.radius,"#dc233455");
    ellipse(e.mark.x,e.mark.y,e.radius*(1-e.wind/e.delay),e.radius*(1-e.wind/e.delay),"#ff773744");
    if(id===5){
      for(let j=0;j<20;j++){
        const f=clamp(1-e.wind/e.delay-j*.017,0,1);
        ellipse(e.x+(e.mark.x-e.x)*f,e.y-(1-f)*(id===5?50:13)+(e.mark.y-e.y)*f,7-j*.23,5,id===5?(j%2?"#ffe54a":"#f15229"):"#f8f8ff");
      }
    }
  }
  g.save();g.translate(e.x,e.y);ellipse(0,0,19,5,shade);
  if(e.flying)g.translate(0,-31+Math.sin(6*t)*5);
  if(e.flash>0)glow(0,-18,26,"#fffac5");
  if(id===5){
    for(const d of [-1,1]){
      g.save();g.scale(d,1);g.translate(7,-23);g.rotate(Math.sin(t*7)*.32);
      shape("M0 0Q22 -47 59 -43Q42 -25 54 1Q30 -12 18 12Z",e.phase===2?"#ef4a28":"#933453",ink,2);
      shape("M1 0L40 -34L19 9M19 -15L50 -1",null,"#f5a459",1.5);g.restore();
    }
    shape("M-19 -5L-9 -43L-26 -59L-9 -51L0 -65L9 -51L26 -59L9 -43L19 -5L0 1Z",e.phase===2?"#cf342e":"#54294d",ink,2);
    shape("M-16 -41L0 -54L16 -41L10 -21L0 -15L-10 -21Z","#d2713c",ink);
    shape("M-13 -27L-7 -32L7 -32L13 -27L8 -20H-8Z","#a24c37",ink);
    shape("M-8 -23H8L6 -17L3 -21H-3L-6 -17Z","#fff6d2",ink,.6);
    for(let j=0;j<3;j++)shape(`M-8 ${-15+j*5}l8 4 8 -4`,null,"#ffc456",1);
    for(const d of [-1,1]){
      ellipse(d*8,-36,4,2,"#fffa73",-d*.5);
      ellipse(d*8,-36,.85,2,ink);
      ellipse(d*4,-26,1.6,1,ink);
      ellipse(d*18,-6,7,6,"#9a3e34");for(let j=0;j<3;j++)ellipse(d*(14+j*4),-2,1.4,3,cream);
    }
    if(e.phase===2)glow(0,-14,27,"#ff822995");
  }else if(id===3){
    spiderSkin(e);
  }else if(id===2||id===4){
    ridgeSkin61(e);
  }else{
    const large=id===4;
    g.scale(large?1.32:1,large?1.32:1);
    const skin=id===2?"#f3e7bc":id===1?"#de9974":"#74af50";
    for(const d of [-1,1])box(d*5-3,-8,6,9,ink);
    shape("M-9 -22L-12 -5H12L9 -22Z",large?"#635265":"#913d35",ink);
    box(-10,-12,20,3,"#dc9e44");
    shape("M-10 -32L0 -37L10 -32L17 -34L11 -25L7 -17L-7 -17L-11 -25L-17 -34Z",skin,ink);
    for(const d of [-1,1])ellipse(d*5,-26,id===2?3:2,3,ink);
    if(id===1||id===6)shape("M-12 -27Q-9 -47 12 -34L11 -28Z","#522d48",ink);
    if(id===2)shape("M-9 -21H9V-12L0 -4L-9 -12Z",e.block?"#75e8ff":"#7c8990",ink);
    if(large){g.save();g.translate(11,-13);g.rotate(e.wind>0?-.6:1);box(-2,-23,4,28,wood);box(-10,-32,20,12,"#adb4bb");g.restore()}
  }
  const y=-h-(id===4||e.matron?11:0);
  tag(0,y,(e.invader?"⚑ ":"")+(e.matron?"Guardiã":ridgeNames[id])+(e.phase===2?" II":e.block?" ◆":""),e.invader?"#ff9978":cream);
  box(-20,y+3,40,4,ink);box(-19,y+4,38*e.hp/e.life,2,"#fc6b55");g.restore();
}
function drawRidge(){
  if(!valeLayer)valeLayer=paintRidge();
  const z=p.vale.zone;
  g.save();g.translate(-clamp(p.x-vw/2,0,1400-vw),-clamp(p.y-vh*.6,0,1000-vh));
  g.drawImage(valeLayer,0,0,1400,1000);
  if(z===8){
    if(villageStage()>=1){fence(378,371,7);fence(648,328,8)}
    if(villageStage()>=2)house(322,278,85,true,false);
    for(let j=0;j<40;j++){
      const u=(t*.45+j*.61)%1;
      ellipse(1090+(j*61)%264+Math.sin(j+t)*6,640+j*91%185-54*u,1.4*(1-u),2*(1-u),"#ffb644");
    }
    for(let j=0;j<100;j++){
      const y=(j*23+52*t)%1000;
      if(y<470||y>547)ellipse(858+j*29%72,y,5,1,"#d3ffff99");
      ellipse(852+j*19%84,175+Math.sin(t*3+j)*7,5,2,"#e8ffff8c");
    }
    drawPass61();
    drawNest68();
    for(const [i,[x,y,name]] of ridgeSites.entries())if(i!==2)tag(x,y-42,name,cream);
    for(const h of workers){
      if(h.asleep)continue;
      hero(h.x,h.y,h.i<2?"#ad6842":"#237286","#78402e",!!h.walking,false);
      if(h.i<2)workerGesture61(h);
      else{
        g.save();g.translate(h.x+7,h.y-12);g.rotate(h.cut>0?h.angle+1.57:.6);
        box(-1,-19,2,22,wood);box(-3,-22,5,15,"#daffff");g.restore();
      }
      tag(h.x,workerTagY61(h),(h.group?"◆ ":"")+h.name+(h.i<2?"":" · "+(1+p.ridge.escorts)),cream);
    }
    if(p.ridge.silk){
      drawIris68();
    }else{
      for(let j=0;j<6;j++)glow(200+j*25,674+11*Math.sin(j)+3*Math.sin(t*3+j),8,"#6ffff6cc");
    }
    if(caravan)drawTrader(caravan);
    if(p.time<6||p.time>=20)tag(470,228,"Zzz",cream);
  }else if(z===10){
    tag(340,195,"Biblioteca");tag(550,183,"Trono");if(!drill69)tag(765,247,"Arsenal");tag(550,531,"↓ Saída");
  }else{drawSilk();tag(318,306,"Saída");tag(787,289,p.ridge.chest?"Vazio":"Tesouro")}
  // A expedição passa por trás dos alvos e das marcas de ataque.
  if(z!==10)drawCompany();
  for(const e of valeFoes)ridgeMonster(e);
  if(z===10){drawCora62();drawCompany();if(drill69)drawDrill69()}
  if(p.party)hero(ally.x,ally.y,people[1].c,people[1].h,walk,false);
  hero(p.x,p.y,blue,silver,walk,true);
  if(web>0)for(let i=0;i<8;i++)ellipse(p.x,p.y,19,1,"#fffefbb0",i*.4);
  for(const f of fx)ellipse(f.x,f.y,f.r*(1-f.life*2.7),f.r*(1-f.life*2.7),"#bdffff44");
  if(z===8&&dark())box(0,0,1400,1000,"rgba(15,18,65,"+dark()*.4+")");
  g.restore();if(z===8)drawWeather();
}
