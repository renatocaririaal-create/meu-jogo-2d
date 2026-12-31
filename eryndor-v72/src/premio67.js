// O botão do diálogo grava a entrega e restaura a partida se save() falhar.
function claimAlloy67(){
  if(p.alloy67||!hasWin(0)||!hasWin(2)||p.vale.zone!==1||valeTarget()?.i!==3)return false;
  if(!Number.isSafeInteger(p.pots)||p.pots<0||!Number.isSafeInteger(p.pots+2)){
    say("Confira o estoque de poções antes de receber a liga");
    return false;
  }
  p.pots+=2;
  p.alloy67=true;
  return true;
}

function alloyHeal67(){
  const heal=Math.max(0,Math.min(5,max()-p.hp));
  p.hp+=heal;
  return heal;
}
