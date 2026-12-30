// Cora conserva o atlas na esquerda. Com a direita ensaia as lições de Nina.
function coraGuard69(){
  return [
    "Nina me ensinou a contar os golpes. Quer tentar?",
    "Dois furos! Vamos selar sua fita no livro da Guarda?",
    "Gume! Só o capitão acha que Nina mirou na corda.",
    "Égide! Nina usa aquelas luvas até pra virar página."
  ][p.drill69||0];
}
function greetCora69(a,clock){
  const stage=p.drill69||0;
  const distance=Math.hypot(p.x-a.x,p.y-a.y);
  const near=Math.min(1,Math.max(0,(92-distance)/36));
  if(a.desk&&!near)return false;
  const beat=clock%2;
  const tap=Math.max(0,1-5*Math.min(Math.abs(beat-.4),Math.abs(beat-.9)));
  const wave=Math.sin(clock*3);
  const x=16+5*near+(stage===2?6*wave:0);
  const y=-13-10*near+(stage===0?5*tap:stage===1?2*wave:stage===2?-5*wave:-3*Math.abs(wave));
  shape('M7 -13L'+x+' '+y,null,ink,6);
  shape('M7 -13L'+x+' '+y,null,"#aa678f",4);
  g.save();g.translate(x,y);
  if(stage===0){
    // Duas batidas com a ponta do lápis.
    shape("M-3 -9L2 6",null,ink,4);
    shape("M-3 -9L2 6",null,"#ffce67",2);
  }else if(stage===1){
    box(-3,-5,18,10,ink);box(-2,-4,16,8,"#ffcf70");
    for(const hole of [4,10])ellipse(hole,0,1.7,1.7,ink);
  }else{
    box(-6,-7,18,13,ink);box(-5,-6,16,11,cream);
    shape("M-5 -6L3 0L11 -6",null,"#9b624a",1);
    if(stage===2)shape("M-1 4L6 -4L8 -4L8 -2L1 5Z","#b83837",ink,1);
    else shape("M-1 -3H7V1Q7 4 3 6Q-1 4 -1 1Z","#3e97ba",ink,1);
  }
  ellipse(-3,2,3,3,"#ffc290");
  g.restore();
  return true;
}
