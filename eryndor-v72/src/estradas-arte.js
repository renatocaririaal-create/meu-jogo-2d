function waySign(x,y,title){
  g.save();g.translate(x,y);
  box(-3,-26,6,27,"#4d3030");box(-2,-27,2,26,"#c18a54");
  g.font="bold 9px sans-serif";
  const w=Math.ceil(g.measureText(title).width/2)+6;
  box(-w-1,-35,2*w+2,18,"#412e34");box(-w,-34,2*w,15,"#885330");box(-w,-34,2*w,2,"#e3b56d");
  tag(0,-23,title,"#fff2c9");g.restore();
}
function paintRoad(){
  const layer=document.createElement("canvas"),prev=g,oldSeed=seed;
  layer.width=2200;layer.height=1700;seed=20483;
  g=layer.getContext("2d");g.scale(2,2);
  try{
    box(0,0,1100,850,fade(0,0,0,850,"#547e48","#a6c763"));
    for(let i=0;i<2000;i++)ellipse(R(1100),R(850),6+R(38),2+R(11),pick(["#23573332","#eadd7937"]),-.33);
    for(let i=0;i<2100;i++)tuft(R(1100),R(850),3+rand()*3,grass);
    const road=new Path2D("M550 -10Q534 197 550 310C575 417 528 503 550 590L550 735 M130 310C300 277 387 324 550 310S836 332 1120 310 M-10 590Q251 566 550 590T1120 590");
    for(const east of [false,true]){
      road.moveTo(bypassX(310,east),310);
      for(let y=314;y<=590;y+=4)road.lineTo(bypassX(y,east),y);
    }
    g.lineJoin=g.lineCap="round";
    for(const [w,c] of [[62,"#4d683966"],[57,"#a37445"],[54,"#cb9a5d"],[48,"#dfbb7b"]]){
      g.lineWidth=w;g.strokeStyle=c;g.stroke(road);
      for(const y of [310,590])ellipse(550,y,w*.85,w*.83,c);
    }
    for(let i=0;i<29000;i++){
      const x=R(1100),y=R(670);
      if(g.isPointInStroke(road,x*2,y*2)||Math.hypot(x-550,y-310)<38||Math.hypot(x-550,y-590)<38)ellipse(x,y,1+rand()*3,.5+rand(),pick(["#fff0b48a","#9a653e56","#ffdf9caa"]));
      else if(i%130===0)for(let j=0;j<6;j++)flower(x+R(21),y+R(10),pick(["#ffcf65","#fff0b4","#e492b1"]));
    }
    for(const y of [70,126,182,232,453,505,754,814,874]){
      for(let x=-6;x<1160;x+=37+R(47)){
        if(y>400&&y<520&&(x<392||x>710))continue;
        if(Math.abs(x-550)<105&&y<700)continue;
        g.drawImage(canopies[R(9)],x-56,y-116+R(31),103+R(19),102+R(22));
      }
    }
    for(const x of [231,412,687,839,982]){
      if(x===839||x===231)continue;
      scenery(x%3,x,255,.81,x%2);scenery(7,x+24,271,.58,true);
      scenery((x+1)%3,x,519,.83,x%2);scenery(5,x-15,536,.6);
    }
    for(const y of [142,231,410,505,678])for(const x of [456,648])scenery(7,x,y,.64);
    box(0,145,126,278,fade(0,145,120,0,"#145d80","#4cbec0"));
    for(let i=0;i<210;i++)ellipse(R(125),146+R(275),2+R(6),.65,"#d8fffc6e");
    for(let i=0;i<63;i++)ellipse(122+R(12),145+i*4.4,5+R(7),3+R(5),pick(["#86705e","#c6b286","#e9cc8d"]));
    for(let j=0;j<15;j++){
      box(70+j*7,284,7,53,wood);box(70+j*7,285,6,50,pick(["#c48950","#b97a44","#d79f67"]));
    }
    fence(72,287,8);fence(72,338,8);
    for(const [x,y,text] of [[592,182,"↑ Elden"],[454,255,"← Cais"],[645,255,"Trevo • Aster →"],[631,426,"↓ Serra"],[451,534,"← Pinheiros"],[647,534,"Bruma →"],[599,663,"Serra ↓"],[189,294,"← Âmbar"],[952,256,"Trevo • Aster →"],[152,579,"← Pinheiros"],[942,579,"Bruma →"]])waySign(x,y,text);
    paintBypasses();
    crossroads65();
    return layer;
  }finally{g=prev;seed=oldSeed}
}
function ferry(x,y,onboard){
  g.save();g.translate(x,y+2*Math.sin(t*3));g.rotate(.028*Math.sin(t*2));
  ellipse(0,3,55,7,"#0d496288");
  shape("M-53 -17Q0 -7 54 -19L38 2Q0 10 -39 2Z","#80422c",ink);
  box(-17,-84,4,71,wood);
  shape("M-12 -79Q20 -62 31 -29L-12 -24Z","#fff2cc",ink);
  shape("M-11 -65Q11 -56 21 -40L-11 -48Z","#ba4537");
  if(onboard)hero(9,-10,blue,silver,false,true);
  shape("M-52 -17Q0 -7 53 -18L48 -10Q0 0 -47 -10Z","#e4ae57",ink);
  for(const a of [-30,-6,26])ellipse(a,-6,2,2,cream);
  g.restore();
}
function drawRoad(){
  if(!valeLayer)valeLayer=paintRoad();
  g.save();g.translate(-clamp(p.x-vw/2,0,1100-vw),-clamp(p.y-vh*.58,0,850-vh));
  g.drawImage(valeLayer,0,0,1100,850);ferry(42,320,false);
  drawPost59();drawCourier59();
  millMotion();blueFlag(895,460,p.pennant===2);drawRoadLife();drawMilestone61();drawIncident();
  drawCompany();
  if(p.party)hero(ally.x,ally.y,people[1].c,people[1].h,walk,false);
  hero(p.x,p.y,blue,silver,walk,true);
  if(dark()>0)box(0,0,1100,850,"rgba(16,26,68,"+dark()*.38+")");
  g.restore();drawWeather();
}
function drawTravel(X,Y){
  g.save();
  if(!room&&!p.coast&&!p.harbor&&!p.inCave){
    if(!p.vale.zone)waySign(361-X,480-Y,"Rotas ↓");
    if(p.vale.zone===1)waySign(64-clamp(p.x-vw/2,0,3170-vw),324-clamp(p.y-vh*.62,0,560-vh),"← Estradas");
    if(p.vale.zone===4)waySign(136-clamp(p.x-vw/2,0,1100-vw),399-clamp(p.y-vh*.6,0,920-vh),"← Estradas");
    if(p.vale.zone===6)waySign(954-clamp(p.x-vw/2,0,1100-vw),463-clamp(p.y-vh*.59,0,900-vh),"Estradas →");
  }
  if(crossing){
    const u=crossing.age/crossing.duration;
    g.globalAlpha=Math.min(1,Math.min(u,1-u)*(crossing.sea?7:2.6));
    if(crossing.sea){
      box(0,0,vw,vh,fade(0,0,0,vh,"#78cce0","#174e76"));
      for(let i=0;i<210;i++)ellipse((i*97+vw*4+u*200)%vw,i*53%vh,2+i%8,.8,"#edffff70");
      ferry(vw*(crossing.direct==="porto"?.24+.52*u:.76-.52*u),vh*.61,true);
    }else box(0,0,vw,vh,"#152a32");
    tag(vw/2,vh*.69,crossing.name,cream);
  }
  g.restore();
}

// Talhadas nas bordas do piso, as guias não competem com as áreas de ataque.
function crossroads65(){
  for(const y of [310,590]){
    const port=y===310;
    for(const side of [-1,1]){
      g.save();g.translate(550,y);g.scale(side,1);
      for(const edge of [-1,1]){
        g.save();g.scale(1,edge);
        const curb="M12 42 Q31 41 40 25 L70 25";
        for(const [w,c] of [[7,"#895e44"],[5,"#f1cb88"],[3,port?"#488889":"#a2573a"]])shape(curb,null,c,w);
        for(const [x,b] of [[12,42],[25,39],[34,33],[40,25],[51,25],[63,25]]){
          box(x-1,b-3,1,6,"#814b3999");
          box(x,b-3,1,6,"#ffedb4aa");
        }
        g.restore();
      }
      g.globalAlpha=.65;
      if(port){
        for(const k of [0,7]){
          g.translate(0,k);
          shape("M27 0Q34 -6 40 -2Q47 1 53 -5Q51 4 41 2Q34 -1 27 0","#528084");
        }
      }else{
        shape("M26 7L35 -6L39 -1L44 -10L55 7Z","#a55c41");
        shape("M30 1L35 -6L38 -2L35 -3ZM39 -1L44 -10L50 -1L44 -5L43 -2Z","#ffefc3");
      }
      g.restore();
    }
  }
  // As mesmas flores do vale antecipam a aldeia. Cerca toda fora da faixa aberta.
  for(const x of [849,1000]){
    g.save();g.translate(x,232);
    ellipse(31,5,52,15,"#32432f61");
    fence(0,-8,5);
    for(let j=0;j<3;j++){
      const b=j*8-7;
      ellipse(30,b,34,5,"#714834");
      ellipse(30,b-1,31,3,"#a36f42");
      for(let i=0;i<8;i++){
        const u=3+i*8+(j%2)*3;
        ellipse(u-2,b-2,4,2,"#48682e",.7);
        ellipse(u+2,b-3,4,2,"#87b341",-.8);
        if((i+j)%2)flower(u,b-4,j===1?"#fff2bd":"#ec8495");
      }
    }
    g.restore();
  }
}
