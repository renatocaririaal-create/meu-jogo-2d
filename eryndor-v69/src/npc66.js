// A caminhada é a mesma para as duas técnicas. Trocar de ofício não desloca Téo.
const bench66=[
  [0,165,294,"Descanso"],[7,165,316,"Forja"],[9,180,320,"Oficina"],
  [11,165,316,"Forja"],[12,201,350,"Entrega"],[14,165,316,"Forja"],
  [16,180,320,"Oficina"],[18,165,316,"Forja"],[19,165,294,"Descanso"]
];
function teoWork66(){
  const job=workShift(bench66);
  if(job.task==="Oficina")job.task=["Polindo âmbar","Ajustando botas","Rebitando placas"][p.temper66];
  return job;
}
function teoWords66(){
  if(p.watch.resin===1)return "Téo afasta o martelo. “Essa casca vai rachar se eu bater. Encaixe nas patas da raposa de pedra, no santuário dos Pinheiros.”";
  return [
    "Téo vira a pinha contra a luz. “É o corte da cunha do Rui! Ele jurou que nunca mais ia tentar. Entre na Forja e mostre isso a ele no balcão.”",
    "Téo bate os calcanhares. “Rui copiou seu Avanço nas minhas botas. Ontem pulei uma brasa sem soltar a bandeja. Nem um prego caiu!”",
    "Téo mostra dois riscos na placa. “O primeiro é do martelo do Rui. O segundo é meu. Com seu Aparo, até eu consegui responder a tempo.”"
  ][p.temper66];
}
function apprenticeGesture66(a,x,y){
  const u=Math.sin(t*5);
  if(a.task==="Polindo âmbar"){
    ellipse(x,y-3,5,6,ink);ellipse(x,y-3,4,5,"#ec9938");
    ellipse(x-1,y-4+u*2,2,1,cream);
  }else if(a.task==="Ajustando botas"){
    box(x-5,y-9,7,10,ink);box(x-5,y-3,12,6,ink);
    box(x-4,y-8,5,9,"#994e38");box(x-3,y-2,9,3,"#c88248");
    box(x-5,y-6+u,7,2,cream);
  }else if(a.task==="Rebitando placas"){
    box(x-5,y-8,11,10,ink);box(x-4,y-7,9,8,"#86a8bc");
    for(const k of [-2,2])ellipse(x+k,y-3,1,1,cream);
    box(x-3,y-12+u*3,7,3,ink);
  }else return false;
  return true;
}
function naraCamp66(){
  const n=p.company.heroes[1];
  const present=n?.zone===6&&n.hp>0&&dist(n,landmarks[3])<62;
  const intro=present?"Nara vira a folha com a ponta da faca. ":"Uma folha presa ao banco leva a assinatura de Nara. ";
  const note=p.watch.resin===1?"As ranhuras da casca cabem nas patas da raposa de pedra. Volte ao santuário a leste.":p.watch.resin===2?[
    "Risquei o javali da lista de caça. Três pares de pegadas hoje! Mostre a pinha a Rui na Forja de Elden. Ele ainda acha que a culpa foi dele.",
    "Téo mandou as botas novas. Testei seu Avanço na lama. A trilha dos leitões ficou intacta.",
    "O aprendiz mandou uma placa de treino. Hoje os recrutas praticaram seu Aparo sem assustar a ninhada."
  ][p.temper66]:"Ouvi leitões na trilha ao sul do santuário. Antes de atacar o pai, veja o que prende as presas dele.";
  return intro+"“"+note+"”";
}
