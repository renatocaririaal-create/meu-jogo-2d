// A escolha fica na partida e não cria um item revendável ou uma segunda entrega.
function windOffer65(){
  return "<strong>Ervas</strong> • 2 poções. Cada dose cura mais 6 PV no Vale de Aster, na Cripta e no Templo.<br><strong>Moedas</strong> • 16 moedas. Lira passa a cobrar 6 por poção em vez de 8.";
}
function windReward65(choice){
  if(p.wind65!==1||!atWindIara65()||![2,3].includes(choice))return;
  const herbs=choice===2,key=herbs?"pots":"gold",gain=herbs?2:16;
  if(!Number.isSafeInteger(p[key])||p[key]<0||!Number.isSafeInteger(p[key]+gain)){
    say(herbs?"Abra espaço para duas poções":"Abra espaço para 16 moedas");
    return;
  }
  p[key]+=gain;
  p.wind65=choice;
  return ()=>say(herbs?"+2 poções • Cura reforçada no vale":"+16 moedas • Desconto em Lira");
}
function windHeal65(){
  return p.wind65===2&&[1,2,3].includes(p.vale.zone)?6:0;
}
function windPrice65(){return p.wind65===3?6:8}
function windLira65(){
  const price=windPrice65(),buyer=p;
  let used=false;
  return ["Comprar poção • "+price,()=>{
    if(used||p!==buyer||p.vale.zone!==1||!(dist(p,vendors[1])<70)||windPrice65()!==price)return;
    used=true;
    if(!Number.isSafeInteger(p.gold)||p.gold<0||!canBottle58()){
      say("Confira a mochila antes da compra");
      return;
    }
    return purchase(price,()=>p.pots++);
  }];
}
