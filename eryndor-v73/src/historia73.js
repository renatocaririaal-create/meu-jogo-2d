// A janela da vila sem farol ensina o sinal. A do farol responde.
function historia73(vila,erro=false){
  if(!vila||vila!==pousada73())return;
  const sol=vila===2,nome=sol?"Sol":"Cedro",outra=sol?"Cedro":"Sol";
  const descanso=["Amanhecer",()=>descansar73(vila)];
  const abrir=(texto,opcoes=[])=>dialog("Pousada de "+nome,
    memoria73(vila)+"<br><br>"+texto,[...opcoes,descanso]);
  const titulo="<b>As duas janelas</b><br>";
  if(podeSinal73(vila,0)){
    if(erro)return abrir(titulo+(sol?
      "“A última estrela some na fumaça. O que solta fumaça no telhado?”":
      "“Aqui ninguém falou em pão. Siga o fio até a curva da trilha. Que árvores ficam lá?”"),
      [["Tentar de novo",()=>()=>historia73(vila)]]);
    const escolher=resposta=>()=>{
      if(!podeSinal73(vila,0))return;
      if(resposta!==vila)return ()=>historia73(vila,true);
      p.sinal73=1;
      return ()=>historia73(vila);
    };
    return abrir(titulo+(sol?
      "Uma menina desenha quatro estrelas na farinha. “Na carta que mandei pra Cora, o que a última estrela toca quando é hora de sovar o pão?”":
      "Um menino estica um fio entre quatro pregos. “Na carta que mandei pra Cora, o fio desenha a trilha que o pai pega pra casa. O que cresce na curva?”"),
      [["Chaminé",escolher(2)],["Pinheiros",escolher(1)]]);
  }
  if(podeSinal73(vila,1))return abrir(titulo+(sol?
    "A menina larga a massa e abre a janela. “Quatro piscadas na curva dos pinheiros? O pai dele vai enxergar daqui!”":
    "O menino puxa o cordão da cortina. “Quatro piscadas quando a estrela tocar a chaminé? Vou avisar que estamos a caminho.”")+
    "<br><br>+20% de XP base nas próximas vitórias contra o Eco de Vésper.",
    [["Transmitir sinal",()=>premio73(vila)]]);
  if(destino73())return abrir(titulo+(p.sinal73===1?
    (sol?"“Isso! Quando a estrela tocar a chaminé, pisque a luz quatro vezes.”":
      "“Isso! Peça quatro piscadas na curva dos pinheiros. O pai vai saber onde dobrar.”"):
    "“A vila sem farol mandou uma carta pra Cora. Descubra o sinal das crianças.”")+
    "<br><br>Vá à pousada de "+outra+(sol?" a oeste.":" a leste."));
  abrir(p.sinal73===2?titulo+"✓ As duas vilas se falam. +20% de XP base nas próximas vitórias contra o Eco de Vésper.":"Descansar até amanhã?");
}
