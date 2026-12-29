// Os horários não movem ninguém de repente no meio de uma entrega.
// Nilo continua com a rotina da escola depois de receber os livros.
const patrolStops60=[
  [0,1158,317,"Na vigília"],[5,1137,330,"Conferindo a ronda"],
  [9,1178,356,"Medindo a estrada"],[14,1160,321,"Atualizando o mapa"],
  [17,1131,344,"Esperando a patrulha"],[20,1158,317,"Na vigília"]
];
const scribeStops60=[
  [0,660,312,"Em casa"],[6,637,326,"Secando as cartas"],
  [11,684,349,"Copiando itinerários"],[15,661,325,"Despachando cartas"],
  [19,660,312,"Em casa"]
];
function resident60(r){
  if(r.i===1&&p.vale.letter!==3)return {...r,...workShift(scribeStops60)};
  if(r.i!==2)return r;
  const duty=workShift(patrolStops60);
  if(!duty.walk&&duty.task==="Atualizando o mapa")
    duty.task=p.guide60?"Traçando a rota de resgate":p.archive60?"Comparando os sinais":"Atualizando o mapa";
  return {...r,...duty};
}
function residentLine60(i){
  if(i===1){
    if(p.vale.letter===1)return "";
    if(p.guide60)return "<br>“A lista de desaparecidos encolheu. A Sena me fez contar duas vezes.”";
    if(p.archive60)return "<br>“A Sena põe um alfinete em cada pista. Procure a patrulha na Vila das Brumas.”";
    return p.vale.letter===3?"":"<br>“Molhou o papel? Deixe secar. A última cópia que esfreguei ficou sem um vale inteiro.”";
  }
  if(i!==2)return "";
  if(p.guide60)return "<br>Sena dobra o mapa pelas marcas gastas. “Hoje a patrulha voltou antes de escurecer. Pela primeira vez, sobrou sopa.”";
  if(p.archive60===3)return "<br>“As duas inscrições! Por um instante achei que teria de mandar outra equipe lá.”";
  if(p.archive60===1)return "<br>“Gelo, conferido. Falta o abrigo ao sul do Templo Solar. Nas faixas duplas, fique entre os raios.”";
  if(p.archive60===2)return "<br>“Sol, conferido. Procure o abrigo ao norte da Cripta. No ataque em anel, o centro é seguro.”";
  return "<br>“Conto os passos de ida e as tigelas vazias na volta. Preciso localizar dois abrigos. Na Cripta, procure ao norte. No Templo Solar, ao sul.”<br>Saia do círculo cheio. No anel, entre no centro. Entre os dois raios há uma passagem.";
}
function gesture60(r){
  if(r.walk||r.task==="Em casa"||(r.i!==1&&r.i!==2)||Math.abs(r.x-p.x)>vw/2+40)return;
  const bob=Math.sin(t*2+r.i);
  g.save();
  if(r.i===1){
    g.translate(r.x-12,r.y-13+bob);
    g.rotate(-.17);
    shape("M-7 -4H6V5H-7Z",cream,ink,1);
    shape("M-7 -4L0 1L6 -4",null,"#8c5436",1);
    ellipse(0,1,1.7,1.7,"#bc3332");
    g.translate(3+2*Math.sin(5*t),-2+bob);
    shape("M0 0Q0 -8 8 -10Q8 -2 0 0Z","#9cdccf",ink,.9);
    shape("M-2 2L5 -7",null,ink,.8);
  }else{
    g.translate(r.x+11,r.y-14+bob);
    g.rotate(.18*bob);
    shape("M-8 -5L-2 -7L2 -5L7 -7V4L2 6L-2 4L-8 6Z","#f7d497",ink,1.3);
    shape("M-2 -6V4M2 -4V5",null,"#bf8654",.8);
    shape("M-6 1Q-1 -6 4 -2",null,"#8b5237",1);
    if(p.archive60&1)ellipse(-5,0,1.6,1.6,"#008cb5");
    if(p.archive60&2)ellipse(4,-2,1.6,1.6,"#bd402b");
    if(p.guide60){
      ellipse(0,4,4.5,4.5,ink);ellipse(0,4,3.4,3.4,"#fdbd44");
      shape("M0 1L2 6L0 5L-2 6Z",ink);
    }
  }
  g.restore();
}
