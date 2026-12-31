function manifesto72(){
  if(!atNilo72()||p.vale.moss!==2)return;
  if(p.carga72===2)return dialog("Nilo • A marca da Lua",
    "Nilo abre o livro dos fornos comunitários. Ao lado da assinatura dele há uma lua de farinha.<br><br>“Agora cada casa marca o pão assim, com a borda de uma caneca. Até o Bram aprendeu.”");
  if(p.carga72!==1)return;
  dialog("Nilo • Manifesto da Lua",
    "Uma mancha cobre o destino da farinha. Nilo desdobra o papel contra a luz. O selo é uma meia-lua com um furo.<br><br>“A botica usa um círculo inteiro. O estábulo e os fornos usam meia-lua. Só quem reparte pão faz um furo pra passar o cordão.”<br><br>Onde registrar a farinha de Bram?",[
      ["Botica",()=>review72("A marca da botica é redonda como a boca de um frasco. Olha a curva que falta.")],
      ["Fornos comunitários",()=>{
        if(p.carga72!==1||p.vale.moss!==2||!atNilo72())return;
        if(!grantCargo72())return ()=>say("Abra espaço para 2 poções e volte a Nilo");
        return ()=>dialog("Nilo • A primeira fornada",
          "Nilo assina o manifesto e registra a farinha nos fornos comunitários. Um cordão passa pelo furo do recibo e prende a ponta do papel ao embrulho do pão de Bram.<br><br>“Quem diria que um furo ia salvar a fornada? Tome, pela viagem.”<br><br><strong>+2 poções</strong>");
      }],
      ["Estábulo",()=>review72("A curva bate. Mas o selo do estábulo não tem furo. Quem amarra o recibo ao pão?")]
    ]);
}
function review72(hint){
  if(p.carga72!==1||p.vale.moss!==2||!atNilo72())return;
  return ()=>dialog("Nilo • A dobra","“"+hint+"”",[
    ["Tentar de novo",()=>manifesto72]
  ]);
}
