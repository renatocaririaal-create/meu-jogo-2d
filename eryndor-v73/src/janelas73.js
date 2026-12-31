// O mapa de Cora vai para a vila sem farol. A resposta volta à vila protegida.
function destino73(){
  const b=p.bruma;
  if(p.star62!==2||b.wins!==7||![1,2].includes(b.oath)||![0,1].includes(p.sinal73))return 0;
  return p.sinal73?b.oath:3-b.oath;
}
function pousada73(){
  if(p.vale.zone!==4||crossing||brumaTarget()!=="Pousada")return 0;
  return p.x<550?1:2;
}
function podeSinal73(vila,etapa){
  return (vila===1||vila===2)&&p.sinal73===etapa&&destino73()===vila&&pousada73()===vila;
}
function descansar73(vila){
  if(!vila||pousada73()!==vila)return;
  advanceValeDay();p.hp=max();
}
