if(![1,2].includes(p.knot63)||!p.party||!p.echo||![3,4].includes(p.q))p.knot63=0;
function grantKnot63(n){
  if(!atKnot63()||![3,4].includes(p.q)||p.knot63||![1,2].includes(n))return false;
  p.knot63=n;
  p.tactic=n===1?0:2;
  return true;
}
function lunaHeal63(){
  return 14+(p.ribbon===4&&p.vow==="luna"?6:0)+(p.knot63===1?4:0);
}
function lunaShield63(){
  return p.knot63===2?18:14;
}
// A recarga real combina a entrega de Inês com a decisão de Elden, em décimos de segundo.
function pulseDelay63(){
  return ((p.tide===3?20:30)-(p.vow==="mira"?4:0))/10;
}
function broochEffect63(){
  return "Pulso a cada "+String(pulseDelay63()).replace(".",",")+" s";
}
