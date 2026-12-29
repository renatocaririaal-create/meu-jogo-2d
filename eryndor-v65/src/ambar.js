// A semente perdida pertence a um único disparo e não entra no inventário.
function recoverAmber(e,dt){
  const b=e.seedRun;
  b.age+=dt;
  if(e.warn>0||e.stunned>0||b.age>2.2||dist(p,b)>198){
    e.seedRun=null;
    return false;
  }
  if(dist(p,b)<=19){
    e.seedRun=null;e.stunned=1.4;e.cd=1.85;e.flash=.14;
    say("Semente quebrada · Batedor atordoado!");
    return true;
  }
  if(b.age<.48)return true;
  const d=dist(e,b);
  if(d<=11){
    e.seedRun=null;e.cd=.2;
    say("Batedor recuperou a semente!");
    return true;
  }
  const k=Math.min(1,132*dt/d);
  e.x+=(b.x-e.x)*k;e.y+=(b.y-e.y)*k;
  return true;
}
function amberFacing(e){
  const aim=e.seedRun||(e.warn>0?e.mark:p);
  return aim.x>e.x?1:-1;
}
function drawAmberSeed(){
  const e=enemies[3],b=e.seedRun;
  if(!b||!live(e))return;
  g.save();g.translate(b.x,b.y);
  const bounce=Math.max(0,1-b.age*2)*Math.abs(Math.sin(b.age*16))*12;
  ellipse(0,0,11,4,"#2c243477");
  g.strokeStyle="#fff5ad";g.lineWidth=1.5;g.beginPath();
  g.arc(0,0,19,-Math.PI/2,Math.PI*(1.5-b.age/1.1));g.stroke();
  g.translate(0,-6-bounce);glow(0,0,16+2*Math.sin(10*t),"#ff9922c0");
  shape("M0 -9Q10 0 3 5L-3 5Q-9 0 0 -9Z","#ff842e","#692536",1.4);
  ellipse(-1,-2,1.7,3,"#fff8c3",.3);
  shape("M-5 -17L0 -13L5 -17",null,"#fff9cd",2);
  g.restore();
}
function drawAmberScout(e,phase,dazed,hit){
  const edge="#301b39",gold="#ffd47b",red=hit>.6?"#fff":"#df502c";
  const dive=e.seedRun?clamp((e.seedRun.age-.37)*5,0,1):0;
  const charge=phase>0&&phase<.4?phase/.4:0;
  const kick=phase>=.4?Math.max(0,1-(phase-.4)*6):0;
  const flap=Math.sin(t*29);
  g.save();g.translate(-kick*5,dazed?-9:-26+9*dive+2*Math.sin(t*6));
  g.rotate(.32*dive-.12*charge);
  // As asas têm eixos separados e fecham ao perder altitude.
  for(const side of [-1,1]){
    g.save();g.translate(-3,-4);g.scale(side,1);
    g.rotate(dazed?1.67:.42+side*.28+flap*.36+charge*.35);
    shape("M-2 1Q-6 -15 6 -21Q12 -14 7 -5L11 -8Q12 1 0 3Z","#ffe1a5ce",edge,1);
    shape("M0 0L5 -17M2 -7L7 -11",null,"#bd643e",1);
    g.restore();
  }
  // Ferrão e abdômen segmentado.
  g.save();g.translate(-7,1);g.rotate(.17*Math.sin(t*8)-.32*dive);
  shape("M-19 6L-9 -3L-5 5Z",gold,edge,1);
  ellipse(-5,0,10,7,edge);
  ellipse(-5,0,9,6,red);
  for(const dx of [-10,-5])shape("M"+dx+" -5q-3 5 0 10",null,edge,2.5);
  g.restore();
  for(let j=-1;j<2;j++){
    g.save();g.translate(j*5,4);g.rotate(.36*j-.42*dive);
    shape("M0 0L-2 6L2 9",null,edge,1.7);g.restore();
  }
  ellipse(2,0,11,9,edge);ellipse(2,-1,10,8,red);
  shape("M-6 -5L8 -2L0 3Z",edge);
  if(!dazed)ellipse(3,-1,2,1.5,phase?cream:gold);
  shape("M5 -7Q7 -14 14 -12",null,edge,1.5);
  ellipse(14,-12,2,2,gold);
  g.translate(11,-1);g.rotate(-.14-.25*charge);
  shape("M-3 -3L7 -6L7 6L-3 4Z","#9c3043",edge,1.3);
  ellipse(7,0,4,6,edge);ellipse(7,0,3,5,gold);ellipse(7,0,2,3,"#5c2440");
  if(charge){glow(8,0,14*charge,"#ffbb44");ellipse(8,0,4*charge,4*charge,cream)}
  g.restore();
}
