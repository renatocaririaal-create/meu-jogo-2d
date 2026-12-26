// O golpe já foi confirmado e strikeDamage compartilha o resultado entre alvos.
const masteryGoal=8;
p.mastery=disciplines.map((_,i)=>{
  const old=p.mastery?.[i];
  const hits=Number.isInteger(old?.hits)?Math.max(0,Math.min(masteryGoal,old.hits)):0;
  return {hits,talent:hits===masteryGoal&&[1,2].includes(old.talent)?old.talent:0};
});
function trainArt(i){
  const skill=p.mastery[i];
  if(skill.hits<masteryGoal && ++skill.hits===masteryGoal)
    say(disciplines[i][0]+" dominada! Mochila → Maestrias");
  if(skill.talent===2)magic=Math.max(0,magic-.3);
  return skill.talent===1?2:0;
}
function masteryMenu(){
  dialog("Maestrias","Acerte 8 ataques com cada arma para escolher seu talento. Pulso e golpes no ar não contam. Troque de talento de graça.",
    disciplines.map(([name],i)=>{
      const {hits,talent}=p.mastery[i];
      const status=["Escolher talento","Impacto","Sintonia"][talent];
      return [(i===p.art?"◆ ":"")+name+" · "+(hits===masteryGoal?status:hits+"/8"),()=>masteryDetail(i)];
    }),bag);
}
function masteryDetail(i){
  const {hits,talent}=p.mastery[i];
  const ready=hits===masteryGoal;
  const choose=n=>()=>{p.mastery[i].talent=n;return masteryMenu};
  dialog(disciplines[i][0]+" · "+hits+"/8",
    '<progress style="width:100%;accent-color:#dfa955" max="8" value="'+hits+'"></progress><br>'+
    (ready?"Escolha um efeito para esta arma.":"Continue acertando inimigos para liberar um efeito.")+
    "<br><br><strong>Impacto</strong> dá +2 de dano por alvo.<br><strong>Sintonia</strong> reduz a recarga do Pulso em 0,3 s por ataque certeiro.",
    ready?[[(talent===1?"✓ ":"")+"Impacto",choose(1)],[(talent===2?"✓ ":"")+"Sintonia",choose(2)]]:[],masteryMenu);
}
