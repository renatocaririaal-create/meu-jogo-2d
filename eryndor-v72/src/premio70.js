// O diálogo salva a escolha e a recompensa juntas.
function claimBuoy70(n){
  if(p.buoy70!==1||![2,3].includes(n)||![2,3].includes(p.tide)||p.harbor||!jettyNear())return false;
  const rescue=n===2,key=rescue?"pots":"gold",gain=rescue?2:60;
  if(!Number.isSafeInteger(p[key])||p[key]<0||!Number.isSafeInteger(p[key]+gain))return false;
  if(rescue){
    const life=max();
    if(!Number.isSafeInteger(life)||life<=0||!Number.isSafeInteger(p.hp)||p.hp<0||p.hp>life)return false;
    p.hp=life;
  }
  p[key]+=gain;
  p.buoy70=n;
  return true;
}
