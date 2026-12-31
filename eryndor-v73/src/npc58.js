// Horários desencontrados, com o último turno coincidindo com a madrugada.
// Todos os postos continuam a uma conversa de distância do ponto de encontro.
const portJobs58=[
 null,
 [[0,320,310,"Vigília"],[5,302,328,"Algas"],[9,331,318,"Infusão"],[14,317,299,"Frascos"],[19,320,310,"Vigília"]],
 [[0,555,310,"Repouso"],[6,539,301,"Forno"],[11,574,326,"Almoço"],[16,545,331,"Varanda"],[21,555,310,"Repouso"]],
 [[0,733,387,"Ronda"],[4,748,370,"Recife"],[10,727,401,"Espuma"],[15,729,381,"Cais"],[18,733,387,"Ronda"]]
];
function portRoutine58(a,i){
  Object.assign(a,workShift(i===3&&p.tide===1?guardLuz70:portJobs58[i]));
}
function portLine58(a,n){
  const again=n>1;
  if(a.id==="luz"){
    const memory=p.tide===1||p.buoy70!==undefined?luzMemory70():"";
    if(p.tide>=2&&!p.lens58)return memory+"Dois clarões entre os cacos, lá no fim da praia. Siga à direita e desça até a espuma. ";
    if(memory)return memory;
    return again?"Ainda de olho na maré? ":"Olhos no recife. ";
  }
  if(a.id==="ruiMar"){
    if(p.lens58===2)return "Ainda tenho óleo de sobra desde que você ajudou Luz. ";
    if(p.lens58===3)return "Os remadores viram seu sinal. Trouxeram alga fresca pra reforçar sua cura. ";
    if(p.hp<max()/2)return "Sente aqui. Essa mão mal segura o frasco. ";
    return again?"Separei um frasco pra você. ":a.task==="Algas"?"Colhi na maré baixa. ":"";
  }
  if(a.id==="sol"){
    if(p.tide===3)return again?"Seu lugar junto à janela continua livre. ":"Fiz caldo pra tripulação de Inês. Sobrou uma tigela. ";
    if(p.tide===1||p.tide===2)return "Deixo a sopa em fogo baixo até o filho de Inês voltar. ";
    return again?"O mesmo banco da outra vez? ":a.task==="Forno"?"Cuidado com a assadeira! ":"";
  }
  return "";
}
function portGesture58(a){
  if(a.walk||a.id==="ines"||Math.abs(a.x-p.x)>vw/2+35)return;
  g.save();
  const wave=stillPort70()?0:Math.sin(t*2.6+a.x);
  if(a.id==="luz"){
    const raised=p.tide===1||p.lens58===1||a.task==="Recife";
    g.translate(a.x+10,a.y+(raised?-23:-15)+wave);
    g.rotate(raised?-.21+wave*.09:.65);
    box(-2,-2,15,5,ink);box(-1,-1,13,3,"#e5a456");
    box(5,-3,8,7,ink);box(6,-2,6,5,"#875542");
    box(6,-2,6,1,goldPort);
    ellipse(13,.5,2.6,4,ink);ellipse(13,.5,1.5,2.8,"#8df5f7");
  }else if(a.id==="ruiMar"){
    g.translate(a.x+12,a.y-14+wave*1.6);g.rotate(.16*wave);
    box(-2,-7,4,6,ink);box(-2,-7,4,2,"#fabc77");
    ellipse(0,0,5,5,ink);ellipse(0,0,4,4,"#abeced");
    ellipse(0,1,3.6,2.6,"#108779");ellipse(-2,-1,1,1,cream);
  }else if(a.id==="sol"&&a.task!=="Repouso"){
    g.translate(a.x-13,a.y-13+wave*.45);
    shape("M-7 0Q-5 11 5 5L7 0Z","#c45937",ink);
    ellipse(0,0,7,2.6,cream);ellipse(0,0,5.4,1.8,"#e68a2c");
    g.translate(wave,-(t*5%4));
    shape("M-2 -4Q-5 -6 -2 -9M2 -4Q5 -7 2 -11",null,"#fff8dccc",1.4);
  }
  g.restore();
}
function stillPort70(){
  return p.lightMode||(typeof stillWater64!=="undefined"&&stillWater64.matches);
}
