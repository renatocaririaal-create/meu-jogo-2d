// A mesma visita pode incluir a investigação da janela. Só recordVisit conta.
function words71(near,encounters=p.visits[near.id]||1){
  const ada=near.id==="ada";
  const greeting=encounters===1?"":p.beacon?"Eu vi as três luzes no mar! ":"Que bom ver você de novo. ";
  const state=p.semente71||0;
  if(!state){
    if(p.q!==3&&p.q!==4)return greeting+near.msg;
    return greeting+(ada?"Desde que o guardião caiu, ouço uma batida no tronco perto da mina.":"Vi um broto no tronco a noroeste da mina. Leve a semente a Ada, em frente à loja.");
  }
  const line=ada?[
    "", "Essa semente pulsa no mesmo compasso do sino. Mostre aqui na palma da mão.",
    "Nina trouxe a primeira colheita da horta. Agora suas poções curam mais.",
    "O vigia bateu na casca e ela respondeu. A defesa que você ganhou vem daí."
  ]:[
    "", "Guarde a semente na sombra. Ada está na frente da loja, a leste da guilda.",
    "Deixei um canteiro baixo pras crianças. São elas que colhem as folhas das suas poções.",
    "Trancei os ramos do vigia. Puxe um só e a cerca inteira segura o golpe!"
  ];
  if(encounters>=3&&state>=2){
    if(ada)return state===2?"Lembra da primeira gota? Agora cada frasco da horta recupera mais 6 PV.":"O aviso ainda faz minhas botas tremerem. Sua defesa reduz cada golpe em 1, até o mínimo de 1.";
    return state===2?"O canteiro que plantamos já deu sementes. As crianças querem levar a horta até a escola.":"Lembra dos ramos que trancei? Hoje senti a ronda chegar antes de ouvir os passos.";
  }
  return greeting+(line[state]||near.msg);
}

// Manter os pontos de parada evita saltos ao entregar a semente.
const jobs71={
  ada:[null,["Preparando vasos","Separando terra"],["Enchendo frascos","Distribuindo poções"],["Ajustando escudos","Equipando a vigia"]],
  nina:[null,["Escolhendo mudas","Levando mudas"],["Colhendo folhas","Doando ervas"],["Trançando ramos","Levando estacas"]]
};
function seedWork71(a,shift){
  if(shift.walk||shift.task==="Descanso")return;
  const delivery=shift.task==="Feira"||shift.task==="Encomendas";
  shift.task=jobs71[a.id][p.semente71][+delivery];
}
function seedGesture71(a,x,y){
  if(a.id==="nina"){
    if(p.semente71===1){
      box(x-1,y-9,2,9,"#5a983e");
      ellipse(x-3,y-7,4,2,"#97de66",.5);
      ellipse(x+3,y-10,4,2,"#adf473",-.5);
      ellipse(x,y,4,3,"#864929");
      return;
    }
    for(let i=-1;i<=1;i++)ellipse(x+i*3,y-5,2,6,p.semente71===3?"#d8904b":"#91ce54",i*.5);
    box(x-4,y-3,9,2,cream);
  }else if(p.semente71===3){
    ellipse(x,y-5,6,8,ink);ellipse(x,y-5,5,7,"#739ab7");
    box(x-1,y-10,2,10,cream);box(x-4,y-7,8,2,cream);
  }else if(p.semente71===2){
    box(x-2,y-12,4,6,cream);ellipse(x,y-4,5,5,ink);
    ellipse(x,y-4,4,4,"#d54d75");ellipse(x-1,y-6,1,1,cream);
  }else{
    box(x-4,y-6,8,7,"#be663e");box(x-6,y-8,12,3,"#f0ae65");
  }
}
