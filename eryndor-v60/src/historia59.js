// A trilha pode ser encontrada antes de conhecer Dália.
function bagStory59(){
  if(!atBag59())return;
  const start=p.post59;
  const clue=start===1?"A casa de duas chaminés!":"No couro, a marca do correio de Dália.";
  dialog("Um endereço a lápis",
    clue+" Um envelope escapou da bolsa. No lugar do nome, uma criança desenhou duas chaminés. Só uma solta fumaça.<br><br>"+
    "O lacre está inteiro. Volte pelo Santuário e siga a leste até o posto das Estradas.",
    [["Recolher a bolsa",()=>{
      if(!atBag59()||p.post59!==start)return;
      p.post59=2;
      return ()=>say("Santuário a sudeste • Estradas →");
    }]]);
}

function postStory59(){
  if(!atPost59())return;
  const line=courierLine59();
  if(p.post59===0)return dialog("Dália • A última carta",
    line+"Perdi uma bolsa fugindo dos lobos. Tem uma carta do meu sobrinho lá. Ele ainda não sabe escrever, desenha a casa da avó com duas chaminés.<br><br>"+
    "← Entre em Pinheiros. Do Santuário, siga os papéis para noroeste.",
    [["Aceitar entrega",()=>{
      if(!atPost59()||p.post59!==0)return;
      p.post59=1;
      return ()=>say("← Pinheiros • Busque o Santuário");
    }]]);
  if(p.post59===1)return dialog("Dália • No rastro",
    line+"A alça tem um nó duplo. Vá à esquerda até Pinheiros. Do Santuário, siga os papéis para cima e para a esquerda.");
  if(p.post59===2)return dialog("Dália • Duas chaminés",
    line+"Meu sobrinho desenhou até a chaminé fria. Minha mãe só acende o segundo forno quando ele vem visitar.<br><br>"+
    "Fique com o <strong>Fecho de Carteiro</strong>. Dora desconta 2 moedas por poção na caravana.",
    [["Entregar a bolsa",()=>{
      if(!atPost59()||p.post59!==2)return;
      if(!awardPost59())return say("A bolsa continua com você");
      return ()=>say("Fecho de Carteiro • Poção por 8");
    }]]);
  if(p.post59===3)return dialog("Dália • A resposta",
    line+"Olhe o que minha mãe mandou de volta.<br><br>Dália desdobra um desenho. Das duas chaminés sobem espirais de fumaça. “Vou buscar o menino no fim do turno.”");
}
