// A lente pode ser descoberta antes ou depois da entrega da pérola.
function wreckStory58(){
  if(!atWreck58())return;
  dialog("Maré de vidro",
    "No fim da trilha de cacos, uma lente intacta. Você limpa a areia do aro de latão e lê a dedicatória. “Pra Luz, que sempre me acha. Pai.”<br><br>← Procure Luz junto à última lanterna.",
    [["Guardar a lente",()=>{
      if(!atWreck58())return;
      p.lens58=1;
      return ()=>say("← Leve a lente a Luz");
    }]]);
}

function lensStory58(){
  if(p.lens58!==1||portTarget()?.npc?.id!=="luz"||p.pennant===1)return;
  const aim=choice=>()=>{
    if(p.lens58!==1||p.pennant===1)return;
    if(!awardLens58(choice))return say("A lente ficou com você • Tente de novo");
    return ()=>say(choice===2?"Luz no cais • Desconto na botica":"Recife à vista • +1 poção e +5 de cura");
  };
  dialog("Luz • Um só facho",
    "Luz encaixa a lente na lanterna. “Meu pai jurava que eu achava até agulha no mar. Mas só dá pra mirar pra um lado.”<br><br>"+
    "<strong>Cais</strong> • Nilo descarrega à noite. Cada poção custa 2 moedas a menos na botica dele.<br>"+
    "<strong>Recife</strong> • Os mergulhadores alcançam as algas verdes. Ganhe 1 poção e até 5 PV extras por poção.<br><br>Escolha permanente.",
    [["Iluminar o cais",aim(2)],["Sinalizar o recife",aim(3)]]);
}

function lensEpilogue58(){
  if(p.lens58===2)return "Luz aponta pro cais. “Tá vendo aqueles pontinhos verdes? Nilo pintou a lente em cada caixa pra lembrar do seu desconto. Agora até meu pai acha a botica.”";
  if(p.lens58===3)return "Uma alga verde seca no pulso de Luz. “O primeiro mergulhador a voltar trouxe duas. Uma pra sua poção e essa aqui. Reconheci o assobio do meu pai antes de ver a canoa.”";
  return "";
}
