// Etapas 2 e 4 distinguem qual depoimento já foi anotado.
if(![0,1,2,3,4,5].includes(p.windowCase))p.windowCase=0;
// Avalie a vida antes de beber. Um terço exato também ativa a receita.
function herbalReady(){
  return p.hp>0 && p.hp*3<=max() && hasHerbalLesson();
}
function potionPower(){
  const base=p.vale.fair===2?75:50;
  const dew=p.windowCase===5?10:0;
  const silk=p.ridge?.silk?15:0;
  const reef=p.lens58===3?5:0;
  const garden=p.semente71===2?6:0;
  return garden+windHeal65()+base+dew+silk+reef+(herbalReady()?15:0);
}
function windowWitness(){
  return people[[3,2,5,3,2,-1][p.windowCase]];
}
function windowPoint(){
  // O meio do trajeto permanece ao alcance mesmo quando o morador se move.
  const a=windowWitness();
  if(!a)return null;
  const [x,y]={ada:[478,322],teo:[183,322],nina:[226,393]}[a.id];
  return {x,y,name:a.name+" · A Nona Janela"};
}
function windowHint(){
  return ["Fale com Ada perto da loja.","Procure Téo ou Nina a oeste da praça.",
    "Téo viu a gota por último. Procure Nina perto da pousada.",
    "Leve os dois relatos a Ada, perto da loja.",
    "Nina viu a lua antes da folha. Procure Téo perto da forja.",
    "Orvalho de Ada • +10 de cura por poção."][p.windowCase];
}
function drawWindowClue(a){
  const y=a.y-62+Math.sin(3*t)*2;
  glow(a.x,y,11,"#ffd55a99");
  g.save();g.translate(a.x,y);
  shape("M0 -7L6 0L0 7L-6 0Z",cream,ink,1);
  box(-1,-4,2,5,ink);box(-1,2,2,2,ink);g.restore();
}
function windowTalk(a){
  const step=p.windowCase;
  if(a.id==="ada"){
    if(step===3&&p.semente71!==1){windowPuzzle("");return true}
    const actions=[];
    if(p.semente71===1)actions.push(["Mostrar semente",()=>seedChoice71]);
    if(step===3)actions.push(["Resolver a janela",()=>()=>windowPuzzle("")]);
    if(!step)actions.push(["Investigar a janela",()=>{p.windowCase=1;return ()=>say(windowHint())}]);
    const text=!step?"“Contei oito janelas na loja. Na água do balde aparecem nove. Hoje a última embaçou por dentro. Alguém escreveu 999 e desenhou três símbolos. Téo e Nina viram a ordem em que acenderam.”":
      step===5?"“Hoje o balde refletiu o céu. Guarde a receita do orvalho.”":"“Ainda falta um depoimento.”";
    const news=p.semente71||p.q===3?words71(a,p.visits.ada)+"<br><br>":"";
    dialog("Ada • A Nona Janela",news+(step===3?"As duas pistas estão aqui. Vamos testar a sequência?":text+"<br><br>"+(!step?"Encontre os dois a oeste da praça. Acompanhe pelo Mapa de Elden.":windowHint())),actions);
    return true;
  }
  if(![1,2,4].includes(step)||!["teo","nina"].includes(a.id))return false;
  const teo=a.id==="teo",known=step===(teo?2:4);
  dialog(a.name+" • A Nona Janela",teo?
    "“Na forja a gente aprende a olhar pelo reflexo do metal. A gota acendeu por último. Quando secou, ouvi um menino tossir.”":
    "“A lua apareceu antes da folha. Eu lembro porque a sombra da folha cobriu metade dela.”",
    known?[]:[["Anotar pista",()=>{
      p.windowCase=step===1?(teo?2:4):3;
      return ()=>say(windowHint());
    }]]);
  return true;
}
function windowPuzzle(seq,miss=false){
  const signs=["Lua","Folha","Gota"];
  const choose=i=>()=>{
    if(p.windowCase!==3)return;
    const next=seq+i;
    if(!"012".startsWith(next))return ()=>windowPuzzle("",true);
    if(next.length<3)return ()=>windowPuzzle(next);
    return ()=>dialog("A voz no vidro",
      "O vidro cede. Um menino sopra três sementes para o lado de cá. “Se Luna perguntar, diga que a nona janela só abre por fora.”"+
      (p.ribbon===4?" Você reconhece a voz de Nilo.":" A vidraça se fecha sobre o número 999.")+
      "<br><br>Ada esmaga as sementes e ensina a preparar o orvalho. Cada poção recupera mais 10 de vida.",
      [["Aprender a receita",()=>{if(p.windowCase===3)p.windowCase=5}]],()=>windowPuzzle(""));
  };
  dialog("Ada • A Nona Janela",(miss?"O vidro escureceu. Tente novamente.":"Toque nos símbolos na ordem em que acenderam.")+
    "<br><br>Téo · A gota veio por último.<br>Nina · A lua veio antes da folha.<br><br>"+
    [0,1,2].map(i=>seq[i]===undefined?"◇":signs[seq[i]]).join("　→　"),
    signs.map((s,i)=>[s,choose(i)]));
}
