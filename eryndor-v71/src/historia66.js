// O teste pode ser repetido sem gastar a pinha. Só a técnica fica na partida.
function atTemperDesk66(){
  return atRui66() && p.watch.resin===2;
}
function temperTalk66(){
  if(!atTemperDesk66())return;
  const back=()=>{if(atTemperDesk66())service()};
  if(p.temper66){
    const ending=p.temper66===1?
      "Rui mostra uma bota de aprendiz. “Deixei o calcanhar solto como o seu. Hoje o menino desviou de uma brasa antes de eu abrir a boca.”<br><br><strong>Avanço</strong> • A esquiva recarrega 0,2 s mais cedo.":
      "Uma placa de treino pende da parede. “O menino já espera a placa voltar pra dar o segundo golpe. Antes só acertava o ar.”<br><br><strong>Aparo</strong> • +0,6 s para contra-atacar após uma defesa perfeita.";
    return dialog("Rui • A lição",ending,[],back);
  }
  const wrong=()=>dialog("O risco no metal",
    "Rui risca três figuras na fuligem. Uma presa, um tronco e uma fenda. “Olha a ordem. Enquanto ele corria, a casca ainda estava inteira.”",
    [["Tentar de novo",()=>temperTalk66]],back);
  const choose=n=>()=>{
    if(!atTemperDesk66()||p.temper66)return;
    return temperReward66(n);
  };
  const lesson=()=>{
    if(!atTemperDesk66()||p.temper66)return;
    dialog("A têmpera da mata",
      "“Isso. A casca abriu no choque. O que você faz no instante seguinte?” Rui abre espaço junto à bigorna.<br><br><strong>Avanço</strong> • A esquiva recarrega 0,2 s mais cedo.<br><strong>Aparo</strong> • +0,6 s para contra-atacar após uma defesa perfeita.<br><br>Escolha permanente e gratuita. A pinha continua com você.",
      [["Avanço",choose(1)],["Aparo",choose(2)]],()=>temperTalk66);
  };
  dialog("Rui • A marca",
    "Rui vira a pinha na palma. “Gravei isso quando tentei soltar aquele javali. Quebrei três cunhas. Quase perdi o polegar.” Ele recolhe a mão.<br><br>“Me conta. Quando foi que a resina cedeu?”",
    [["Durante a corrida",()=>wrong],["Depois do choque",()=>lesson]],back);
}
