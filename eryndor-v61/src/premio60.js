// O diálogo salva a escolha e desfaz a concessão inteira em caso de falha.
function awardGuide60(){
  if(p.guide60===true||p.archive60!==3||p.vale.zone!==1||valeTarget()?.i!==2)return false;
  const cap=max();
  if(!Number.isSafeInteger(cap+8)||!Number.isSafeInteger(p.hp)||p.hp<1||p.hp>cap)return false;
  p.guide60=true;
  p.hp+=8;
  return true;
}
