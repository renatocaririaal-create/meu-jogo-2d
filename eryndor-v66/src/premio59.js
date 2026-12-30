function awardPost59(){
  if(p.post59!==2||!atPost59())return false;
  p.post59=3;
  return true;
}
function cartCost59(){return p.post59===3?8:10}
// O fecho é permanente e não ocupa um espaço vendável. Dora usa o mesmo
// estoque em Aster, nas Estradas e na Serra, com reposição na virada do dia.
function cartBalance59(){
  return Number.isSafeInteger(p.gold)&&p.gold>=0;
}
function cartStock59(){
  return Number.isSafeInteger(p.company.stock)&&p.company.stock>=0&&p.company.stock<=6;
}
function buyCart59(price){
  if(price!==cartCost59()||!cartBalance59()||!cartStock59())return say("Confira a oferta de Dora");
  if(!p.company.stock)return say("Esgotado • volte amanhã");
  if(!canBottle58())return say("Sem espaço para outra poção");
  purchase(price,()=>{p.company.stock--;p.pots++});
}
function sellCart59(){
  if(!Number.isSafeInteger(p.ridge.fish)||p.ridge.fish<1)return say("Sem peixe para vender");
  if(!cartBalance59()||!Number.isSafeInteger(p.gold+5))return say("Sem espaço para as moedas");
  p.ridge.fish--;p.gold+=5;say("+5 moedas");
}
