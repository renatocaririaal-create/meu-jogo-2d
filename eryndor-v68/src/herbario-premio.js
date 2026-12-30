// O diálogo salva a transação. Aprender a receita não cria um item vendável.
function hasHerbalLesson(){
  return p.vale.letter===3 && p.herb===3;
}
function claimLesson(){
  if(p.herb!==2 || p.vale.letter!==3 || p.vale.zone!==1)return false;
  if(!(dist(p,resident(0))<70))return false;
  p.herb=3;
  return true;
}
function flaskTerms(){
  const power=potionPower(),note=(p.lens58===3?" Já inclui +5 PV do recife.":"")+(windHeal65()?" Inclui +6 PV de Iara.":"");
  if(!hasHerbalLesson())return "Poção • até "+power+" PV."+note;
  const base=power-(herbalReady()?15:0);
  return "Poção • até "+base+" PV. Com 1/3 de vida ou menos, até "+(base+15)+" PV."+note;
}
