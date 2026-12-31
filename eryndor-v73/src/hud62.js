// A seta aponta para a zona de interação, não para a fachada do castelo.
function bearing62(x,y){
  return Math.abs(p.x-x)>Math.abs(p.y-y)?(x>p.x?"→":"←"):(y>p.y?"↓":"↑");
}
function skyGoal62(){
  const e=valeFoes[0];
  if(!e){
    if(!p.star62)return nearStar62()?"Retire a lente":"Astrolábio "+bearing62(690,343);
    return p.x<140?"Sair da câmara":"← Saída";
  }
  if(p.x<vesperGate62)return e.echo?"Eco de Vésper →":"Vésper →";
  if(e.wind>0){
    const safe=vesperSafe73(e);
    if(safe)return "Fique fora da marca";
    if(e.cross73)return "X · siga reto ↑↓←→";
    if(e.line&&e.slope73)return "Faixa diagonal · ↑ ↓";
    return e.line?"Faixa · desvie ↑ ↓":e.repeat62?"2º círculo · saia!":"Saia do círculo!";
  }
  if(t<e.openUntil)return "Brecha · +45%!";
  if(p.hp<=max()*.3)return "← Recue à ponte";
  return ["A seguir · faixa","A seguir · círculo","A seguir · X"][e.phase];
}
function nextTown73(){
  return typeof destino73==="function"?destino73():0;
}
function townName73(vila){
  return vila===1?"Cedro":"Sol";
}
function signalRoute73(vila){
  const destino="pousada de "+townName73(vila)+(vila===1?" a oeste.":" a leste.");
  return "As duas janelas · "+(p.sinal73?"2/2<br>Transmita o sinal na ":"1/2<br>Converse com as crianças na ")+destino+(p.sinal73?"":"<br>A pista está na carta da Biblioteca do castelo.");
}
function fieldGoal62(){
  const b=p.bruma,action=brumaTarget();
  if(b.wins!==7){
    if(action==="Guilda"&&!b.style)return "Escolha uma técnica";
    if(b.wins===3)return action==="Câmara"?"Entre na câmara":"Câmara "+bearing62(550,705);
    return b.wins===1?"Ferrão "+bearing62(862,492):b.wins===2?"Asa "+bearing62(238,492):"← Sentinelas →";
  }
  if(!p.star62)return action==="Câmara"?"Entre na câmara":"Lente · Câmara "+bearing62(550,705);
  if(!b.oath)return action==="Guilda"?"Faça o juramento":"Guilda "+bearing62(550,322);
  if(p.star62===1)return action==="Entrar no castelo"?"Entre no castelo":"Castelo "+bearing62(550,291);
  const vila=nextTown73();
  if(vila){
    if(pousada73()===vila)return p.sinal73?"Transmita o sinal":"Descubra o sinal";
    // As cercas terminam na estrada. Só então a passagem lateral se abre.
    const seta=p.y<358?"↓":bearing62(vila===1?184:916,395);
    return "Pousada · "+townName73(vila)+" "+seta;
  }
  if(!duelReady())return "Bruma em paz ✓";
  return action==="Câmara"?"Inicie o duelo":"Duelo · Câmara "+bearing62(550,705);
}
function brumaRoute62(){
  const b=p.bruma;
  if(p.vale.zone===5&&valeFoes.length)return valeFoes[0].echo?"Eco · suba ou desça na faixa diagonal. Saia do círculo. No X, siga reto entre os braços.":"Vésper · faixa e círculo. Depois, retire a lente.";
  if(b.wins!==7)return b.wins===3?"Câmara ao sul ↓ Vença Vésper.":"← Asa de cinza · Ferrão real →<br>Vença os dois em qualquer ordem.";
  if(!p.star62)return (p.vale.zone===4?"Câmara ao sul ↓ ":"")+
    (duelReady()?"Vença o Eco. ":"")+"Retire a lente no Astrolábio a leste.";
  if(!b.oath)return "Faça o juramento na Guilda diante do castelo. A escolha é permanente.";
  if(p.star62===1)return "Entre no castelo ↑ Monte a lente com Cora na Biblioteca, a oeste.";
  const vila=nextTown73();
  if(vila)return (p.vale.zone===5?"Saia pelo portão oeste.<br>":"")+signalRoute73(vila);
  if(p.sinal73===2)return "As duas janelas ✓ +20% de XP base contra o Eco. Pulso +3 de dano base.";
  return "Lente montada ✓ Pulso +3 de dano base.";
}
function guideBruma62(){
  dialog("Guia de Bruma",
    "<b>Agora</b><br>"+brumaRoute62()+
    "<br><br><b>Antes da luta</b><br>Aprenda uma técnica na Guilda ↑ e recupere vida na pousada de qualquer vila."+
    "<br><br><b>Observatório</b><br>Vésper alterna faixa e círculo. Na faixa, suba ou desça. Saia do círculo. O Eco inclina a faixa, mas você ainda pode subir ou descer. Depois do círculo, marca um X. Saia pelo espaço entre os braços, andando só na horizontal ou só na vertical."+
    "<br><br>Se o golpe errar, acerte a brecha. Só o primeiro acerto ganha +45%. Recue até a ponte a oeste para interromper a luta."+
    "<br><br><b>O céu partido</b><br>Após a luta, retire a lente no Astrolábio a leste. Jure proteger uma vila na Guilda. Leve a lente à Biblioteca do castelo."+
    "<br><br>As duas janelas · siga a carta de Cora até a pousada sem farol. Transmita o sinal na outra pousada.<br><br>Até 1,12 s entre acertos · 3º crítico. Os selos reforçam ataque e magia.",[],brumaMenu);
}
