// A lasca já está na espada quando a missão termina. Corrige a exibição
// em partidas antigas sem reabrir a entrega nem pagar moedas outra vez.
if(p.caveQuest===3){
  p.items["Runa do eco"]=1;
  if(quantity("Núcleo de cristal"))p.items["Núcleo de cristal"]=1;
}
// A transação e o cancelamento por falta de espaço são do diálogo.
function grantSignal64(){
  if(!p.coast||p.harbor||p.inCave||p.vale?.zone||!atBeacon()||!p.beacon||p.caveQuest!==3||p.signal64!==2)return false;
  if(!Number.isFinite(p.hp)||p.hp<=0)return false;
  p.signal64=3;
  p.hp=Math.min(max(),p.hp+6);
  return true;
}
function grantRune64(){
  if(p.q!==4||p.caveQuest!==2||!quantity("Núcleo de cristal"))return say("Confira o núcleo de cristal");
  if(!Number.isSafeInteger(p.gold)||p.gold<0||!Number.isSafeInteger(p.gold+120))return say("Confira o saldo");
  p.caveQuest=3;
  p.gold+=120;
  p.items["Núcleo de cristal"]=1;
  p.items["Runa do eco"]=1;
  p.hp=max();
  return ()=>say("Runa do eco • +6 de dano de espada");
}
