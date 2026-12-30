// O molde acompanha as vitórias em qualquer ordem. Não é um item da mochila.
function alloyTalk67(){
  const traveler=p;
  const here=()=>p===traveler&&p.vale.zone===1&&dist(p,resident(3))<70;
  if(!here())return;
  const back=()=>{if(here())visitVale(resident(3))};
  const title="Ravi • A liga do eclipse";
  if(p.alloy67){
    const memory=[
      "Ravi pendura o primeiro molde na porta. “Quem viajar de noite vai saber onde pedir uma luz.”",
      "Ravi mergulha o molde num balde. “Água da fonte do Trevo. Mesmo com a forja fria, dá pra ouvir o metal cantar.”",
      "À luz da forja, Ravi carimba um escudo com o molde. “A guarda pediu um desses pra cada recruta.”"
    ];
    return dialog(title,(memory[p.vale.route]||memory[0])+"<br><br><strong>Liga ativa</strong> • Recupere 5 PV na brecha do morcego, do escorpião ou de Vésper, inclusive no duelo diário.",[],back);
  }
  const wing=hasWin(0),tail=hasWin(2);
  if(!wing||!tail){
    const hint=wing?
      "Ravi encaixa uma asa de cobre no molde. “Falta a outra metade. No Templo Solar, o ferrão do escorpião varre um anel. O centro fica livre. Vença o escorpião e volte aqui.”":
      tail?
      "Ravi finca um ferrão de cobre na bancada. “Falta a asa. Na Cripta de Gelo, o morcego mira um passo à frente. Mude de rumo assim que vir a marca. Vença o morcego e volte aqui.”":
      "Ravi abre um molde partido. “Uma asa e um ferrão. Preciso que você vença os dois pra me contar como se movem.”<br><br><strong>Cripta de Gelo</strong> • O morcego mira à frente do seu passo. Inverta o rumo ao ver a marca.<br><strong>Templo Solar</strong> • O escorpião golpeia em anel. O centro é seguro.";
    return dialog(title,hint,[],back);
  }
  const wrong=()=>dialog("A marca do ferrão",
    "Ravi ergue o molde. A borda deixou um círculo preto na madeira. “Viu onde a madeira ficou clara? O ferrão só alcança a borda.”",
    [["Tentar de novo",()=>alloyTalk67]],back);
  const answer=()=>{
    if(!here()||p.alloy67||!hasWin(0)||!hasWin(2))return;
    if(claimAlloy67())return ()=>dialog(title,
      "“Bem no meio!” Ravi une a asa e o ferrão. Um disco escuro nasce entre as duas pontas.<br><br><strong>+2 poções</strong> • A liga do eclipse recupera 5 PV na brecha do morcego, do escorpião ou de Vésper, inclusive no duelo diário.",[],back);
  };
  dialog(title,
    "Ravi passa fuligem na borda do molde e o aperta contra a bancada. “Imagine que o escorpião vai atacar. Sem sair do círculo, onde você põe o pé pra escapar do ferrão?”",
    [["Na borda do anel",()=>wrong],["No centro do anel",answer]],back);
}
