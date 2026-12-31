// O treino existe só na sala. Apenas a vitória e a escolha vão para o save.
function beginCourt69(){
  if(ridgeNear()!=="Arsenal"||!startDrill69())return;
  projectile=swing=null;
  resetInput();
  soundDrill69("warn","line");
}
function tickCourt69(dt){
  if(!drill69)return;
  const last=drill69.phase;
  stepDrill69(dt);
  if(drill69&&last!==drill69.phase)soundDrill69(drill69.phase,drill69.kind);
}
function strikeCourt69(m){
  // Disparos têm de chegar ao boneco. Não contar uma flecha perdida ao voltar.
  if(landingShot&&Math.hypot(landingShot.x-750,landingShot.y-315)>8)return;
  if(!hitDrill69())return;
  fx.push({x:750,y:298,r:38,m,life:.28});
  if(drill69)soundDrill69("warn",drill69.kind);
}
function finishDrill69(){
  if(p.drill69)return victory69();
  p.drill69=1;
  if(save())return victory69();
  p.drill69=0;
  dialog("Falha ao salvar","Libere espaço e tente registrar os dois acertos de novo.",[
    ["Tentar salvar",finishDrill69]
  ]);
}
