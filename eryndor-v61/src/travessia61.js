// Um orc derrotado não reaparece. A travessia deve valer também para partidas antigas.
function bellDodge61(onDeath=false){
  if(p.vale.zone!==8||p.bell61!==0)return;
  p.bell61=1;
  if(onDeath)return; // ridgeDeath salva junto com a experiência.
  if(!save()){
    p.bell61=0;
    say("Falha ao salvar • tente o sino novamente");
  }else say("Martelo fora do caminho • sino ao norte da ponte");
}
function nearBell61(){
  return p.vale.zone===8&&Math.hypot(p.x-997,p.y-426)<44;
}
function nearVillage61(){
  return p.vale.zone===8&&Math.hypot(p.x-523,p.y-317)<55;
}
function drawMilestone61(){
  const lit=p.bell61>=2;
  g.save();g.translate(505,658);
  ellipse(0,0,17,5,shade);
  shape("M-11 0L-9 -29L0 -35L10 -29L12 0Z","#586571",ink,2);
  shape("M-10 -29L0 -36L10 -29L0 -25Z","#b2c1c3",ink);
  box(-8,-23,3,20,"#89999e");
  const c=lit?"#92fff3":"#ffe194";
  if(lit)glow(0,-17,19+Math.sin(3*t)*3,"#71ffe570");
  shape("M-6 -12Q-3 -14 -4 -19Q0 -26 4 -19Q3 -14 6 -12Z",c,ink);
  ellipse(0,-10,1.6,1.5,c);
  g.restore();
}
