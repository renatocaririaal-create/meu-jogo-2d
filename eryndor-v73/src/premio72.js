// Só confirme a entrega quando a recompensa inteira couber no saldo salvo.
function fitsReward72(balance,amount){
  return Number.isSafeInteger(balance)&&balance>=0&&balance<=Number.MAX_SAFE_INTEGER-amount;
}
function grantBram72(a,r){
  if(a!==p.vale||r!==vendors[0]||!atSeller72(r))return false;
  if(a.fair!==2||a.moss!==1)return false;
  if(!Number.isSafeInteger(a.victories)||a.victories<0||a.victories>127||!hasWin(6))return false;
  if(!fitsReward72(p.gold,90)){
    say("Abra espaço para 90 moedas e volte a Bram");
    return false;
  }
  p.gold+=90;
  a.moss=2;
  return true;
}
function grantCargo72(){
  if(p.carga72!==1||p.vale.moss!==2||!atNilo72()||!fitsReward72(p.pots,2))return false;
  p.pots+=2;
  p.carga72=2;
  return true;
}
