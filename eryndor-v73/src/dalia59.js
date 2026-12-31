// A entrega muda o turno seguinte. Mantenha os dois itinerários à vista da caixa.
const mailStops59=[
 [[0,237,570,"Vigília"],[5,245,570,"Triagem"],[8,222,606,"Busca"],
  [14,253,608,"Despacho"],[20,237,570,"Vigília"]],
 [[0,237,570,"Vigília"],[5,245,570,"Triagem"],[8,222,606,"Despacho"],
  [14,253,608,"Lacres"],[20,237,570,"Vigília"]]
];
function courier59(){
  return workShift(mailStops59[p.post59===3?1:0]);
}
function courierLine59(){
  const task=courier59().task;
  if(p.post59===2)return "Esse nó duplo… fui eu que dei! ";
  if(p.post59===1)return task==="Vigília"?"Deixei a luz acesa pra sua volta. ":"A carroça pode esperar. Volte em segurança. ";
  if(p.post59===3){
    if(task==="Lacres")return "Depois daquela bolsa, costuro o fecho duas vezes. ";
    if(task==="Despacho")return "Hoje consegui despachar tudo antes do sino. Lembra do nosso atraso? ";
    return "Reconheço esse passo. É de quem salvou o correio. ";
  }
  if(task==="Busca")return "Já contei os sacos três vezes. ";
  if(task==="Vigília")return "Não largo o posto enquanto faltar uma carta. ";
  return "O selo de Elden nunca pesou tanto. ";
}
function drawCourier59(){
  if(Math.abs(p.x-240)>vw/2+72||p.y+vh*.42<500)return;
  const {x,y,walk,task}=courier59();
  hero(x,y,"#bf3e42","#402b38",walk,false);
  g.save();
  g.translate(x,y);
  const beat=Math.sin(t*4),side=x<240?-1:1;
  g.save();g.scale(side,1);
  shape("M-8 -18L9 -8",null,"#753829",3);
  shape("M4 -12H15V-4L13 -2H6L4 -4Z","#994127",ink,1.2);
  shape("M4 -12H15L11 -7H8Z","#d18c44",ink,.9);
  box(8,-8,3,3,"#fddb81");
  if(!walk){
    g.translate(14,-18+beat);
    if(task==="Vigília"){
      g.rotate(.1*beat);
      ellipse(1,3,12,12,"#fac66242");
      box(-3,-3,8,11,ink);box(-2,-2,6,8,"#ffa430");box(0,0,2,5,cream);
    }else if(task==="Busca"&&p.post59<2){
      // Ela protege os olhos do sol enquanto procura a carroça.
      g.translate(-6,-12);g.rotate(.17*beat);
      shape("M4 8L1 0L-7 -1L-4 -4L4 -3L8 6Z","#ffc08b",ink);
    }else{
      g.rotate(.18*beat);
      shape("M-6 -4H6V4H-6Z",cream,ink);
      shape("M-6 -4L0 1L6 -4",null,"#845139",1);
      ellipse(0,1,1.5,1.5,"#b83d3f");
    }
  }
  g.restore();
  tag(y<590?25:0,y>=590?13:-24,"Dália"+(p.post59===2?" ◆":""),cream);
  g.restore();
}
