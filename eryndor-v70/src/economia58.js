// O diálogo faz o save e reverte a transação inteira se a escrita falhar.
function canBottle58(){
  return Number.isSafeInteger(p.pots) && p.pots>=0 && p.pots<Number.MAX_SAFE_INTEGER;
}
function awardLens58(choice){
  if(p.lens58!==1 || ![2,3].includes(choice) || !p.harbor ||
    ![2,3].includes(p.tide) || portTarget()?.npc?.id!=="luz")return false;
  if(choice===3){
    if(!canBottle58())return false;
    p.pots++;
  }
  p.lens58=choice;
  return true;
}
function niloCost58(){
  return 8-(p.pennant===2?2:0)-(p.lens58===2?2:0);
}
function buyNilo58(cost){
  if(!p.harbor || portTarget()?.npc?.id!=="ruiMar" || cost!==niloCost58() ||
    !Number.isSafeInteger(p.gold) || p.gold<0)return say("Consulte a botica de novo");
  if(!canBottle58())return say("Sem espaço para outra poção");
  purchase(cost,()=>p.pots++);
}
