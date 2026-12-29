// As anotações ficam na escola. Nenhuma flor é retirada do canteiro.
function schoolTalk(){
  if(p.vale.zone!==1 || p.vale.letter!==3)return;
  if(p.herb===0)return dialog("Iara • A página em branco",
    "Iara vira o livro de Nilo de cabeça pra baixo. Cai uma pétala. “A chuva levou a tinta da receita de emergência. E eu prometi ensinar a turma hoje.”<br><br>“Olhe os três canteiros à direita, na beira de baixo da estrada. Só a abelha dourada reconhece a flor da receita. Onde ela pousa? Anote sem arrancar.”",
    [["Começar aula",()=>{
      if(p.herb!==0||p.vale.letter!==3||p.vale.zone!==1)return;
      p.herb=1;
      return ()=>say("Procure a abelha à direita →");
    }]]);
  if(p.herb===1)return dialog("Iara • Aula de campo",
    "“Siga a estrada à direita, antes da cripta. Chegue perto de cada flor, na beira de baixo. Observe onde a abelha pousa e procure o pó nas patinhas.”");
  const effect="<strong>Receita de emergência</strong><br>Com um terço da vida ou menos, cada poção recupera até 15 PV a mais.";
  if(p.herb===2)return dialog("Iara • Uma pista de ouro",
    "“Margarida!” Uma menina cola a pétala na sua anotação. Iara sorri. “Na próxima chuva, ainda vamos saber qual é.”<br><br>"+effect,
    [["Concluir aula",()=>{
      if(p.vale.zone!==1||p.herb!==2||p.vale.letter!==3||!claimLesson())return;
      return ()=>say("Receita aprendida • Cura de emergência +15");
    }]]);
  if(p.herb===3)return dialog("Iara • O livro da turma",
    "No lugar da página borrada há um desenho da abelha. Embaixo, cada criança assinou o próprio nome.<br><br>"+effect);
}
function inspectFlower(bed){
  if(![0,1,2].includes(bed)||flowerTarget()?.bed!==bed)return;
  const [name,note,hint]=[
    ["Tulipa coral","Uma gota escorre pela pétala. O cálice está vazio.","Sem abelha • Veja à direita →"],
    ["Margarida branca","Uma abelha pousa no miolo dourado. Quando levanta voo, leva pó nas patas."],
    ["Campânula violeta","O sino de pétalas balança ao vento. Lá dentro, só uma teia fina.","← Sem abelha • Veja à esquerda"]
  ][bed];
  dialog(name,note,[["Anotar",()=>{
    if(p.herb!==1||flowerTarget()?.bed!==bed)return;
    if(bed!==1)return ()=>say(hint);
    p.herb=2;
    return ()=>{pollenSound();say("← Leve a anotação a Iara")};
  }]]);
}
