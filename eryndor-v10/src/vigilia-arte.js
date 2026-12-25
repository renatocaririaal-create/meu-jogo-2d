function paintWatch(){
  const layer=document.createElement("canvas"),prior=g,oldSeed=seed;
  layer.width=2200;layer.height=1800;seed=7192;
  g=layer.getContext("2d");g.scale(2,2);
  try{
    box(0,0,1100,900,fade(0,80,0,760,"#357154","#acc762"));
    for(let i=0;i<2500;i++)ellipse(R(1100),R(900),9+R(38),3+R(10),pick(["#fbe06729","#214b4133"]),-.38);
    for(let i=0;i<2800;i++)tuft(R(1100),R(900),3+rand()*3,grass);
    const road=new Path2D("M178 580 C261 552 351 410 529 437 S793 512 903 477 M529 437 Q488 320 550 227 M178 580 Q136 296 550 227 Q889 233 903 477");
    g.lineCap="round";
    for(const [w,c] of [[42,"#395c3b55"],[38,"#ae864e"],[35,"#cfaa68"],[30,"#dbb979"]]){
      g.lineWidth=w;g.strokeStyle=c;g.stroke(road);
    }
    for(let i=0;i<16000;i++){
      const x=R(1100),y=R(750);
      if(g.isPointInStroke(road,x*2,y*2))ellipse(x,y,1+rand()*2,.6+rand(),pick(["#ffeda691","#9b703956"]));
      else if(i%90===0)for(let j=0;j<6;j++)flower(x+R(21),y+R(10),pick(["#ffd375","#fff3e0","#c99aff"]));
    }
    for(let y=35;y<210;y+=48)for(let x=0;x<1150;x+=43)g.drawImage(canopies[R(9)],x-56,y-116+R(18),112,116);
    for(let y=245;y<858;y+=43)for(const x of [18,1082])g.drawImage(canopies[R(9)],x-56,y-116,112,116);
    for(let y=806;y<1010;y+=47)for(let x=0;x<1150;x+=44)g.drawImage(canopies[R(9)],x-56,y-100+R(15),112,116);
    for(const [x,y] of [[136,290],[322,257],[756,241],[944,300],[361,405],[691,390],[362,673],[631,663],[899,684],[110,481]]){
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
  for(const w of valeFoes)if(w.hp>0&&w.warn>0){
    ellipse(w.mark.x,w.mark.y,27,27,"#da254455");
    ellipse(w.mark.x,w.mark.y,27*(1-w.warn/.68),27*(1-w.warn/.68),"#ff634b66");
  }
  const sprites=[];
  for(const w of valeFoes)if(w.hp>0)sprites.push({y:w.y,draw(){
    const k=w.warn>0?Math.max(0,1-w.warn/.24):0;
    g.save();g.translate(w.x+(k?(w.mark.x-w.x)*k:0),w.y+(k?(w.mark.y-w.y)*k:0)-12*Math.sin(k*Math.PI));
    drawCaveWolf(w);box(-15,-34,30,3,ink);box(-14,-33,28*w.hp/w.life,1.6,"#ff7069");g.restore();
  }});
  for(const h of scouts)sprites.push({y:h.y,draw(){
    hero(h.x,h.y,h.i?"#744890":"#22665e",h.i?"#dc8455":"#593544",h.walking,false);
    if(h.cut>0){
      g.save();g.translate(h.x,h.y-11);g.rotate(h.angle+(h.cut-.155)*4);
      shape("M5 -1L28 -3L35 0L28 3L5 1Z","#cdfeff",ink);
      box(9,-6,3,12,"#ffcd54");g.restore();
    }
    tag(h.x,h.y-48,h.name+(h.rest>0?" · repouso":" · Nv. "+scoutLevel(h.i)),cream);
    box(h.x-12,h.y-44,24,3,ink);box(h.x-12,h.y-44,24*h.hp/100,2,"#5de5b5");
  }});
  if(p.party)sprites.push({y:ally.y,draw:()=>hero(ally.x,ally.y,people[1].c,people[1].h,walk,false)});
  sprites.push({y:p.y,draw:()=>hero(p.x,p.y,blue,silver,walk,true)});
  sprites.sort((a,b)=>a.y-b.y).forEach(o=>o.draw());
  for(const f of fx)ellipse(f.x,f.y,f.r*(1-f.life*2.7),f.r*(1-f.life*2.7),"#b4ffff44");
  if(dark()>0)box(0,0,1100,900,"rgba(16,26,68,"+dark()*.4+")");
  glow(453,394,41+3*Math.sin(t*6),"#ffb13488");
  for(let j=0;j<46;j++)ellipse(70+j*137%960+9*Math.sin(j+t),255+j*59%413+6*Math.cos(t+j),1.4,1,"#fff7adbb");
  g.restore();drawWeather();
}
