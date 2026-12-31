// O marco e a aldeia contam a mesma história mesmo se o jogador chegar pela ponte.
function cargoStory61(){
  if(p.bell61===0)return "Lia larga a rede de pesca. “Como vou ouvir o sino com esse martelo batendo?”";
  if(p.bell61===1)return "Ivo pousa o martelo. “Agora dá pra ouvir o sino da ponte.”";
  if(p.cargo61==="ore")return "Você levou dois minérios. Lia fez uma sopa com o peixe. Até o cocheiro repetiu.";
  if(p.cargo61==="fish")return "Você levou dois peixes. Com o minério, Ivo forjou um eixo novo pra carroça.";
  return "A carga já foi repartida. A aldeia voltou ao trabalho.";
}
function passNotice61(){
  const title="O sino da travessia";
  if(p.bell61===3)return dialog(title,"✓ Travessia concluída<br><br>"+cargoStory61());
  if(p.bell61===2)return dialog(title,"Lia prendeu um recibo ao marco. “Chegou tudo! Sua parte está na Aldeia da Névoa, na Serra ao sul.”");
  const route=[
    "Serra ao sul ↓ Na ponte a leste, desvie do martelo ou vença o orc.",
    "Serra ao sul ↓ Atravesse a ponte a leste e toque o sino ao norte dela.",
  ];
  dialog(title,
    "Bilhete de Lia e Ivo<br>“Na névoa, a última carroça segue o som do sino. Ajude a trazer a carga e dividimos com você.”<br><br>"+route[p.bell61]);
}
function bellTalk61(){
  if(!nearBell61())return;
  const title="O sino da travessia";
  if(p.bell61===0)return dialog(title,"O chão treme a cada martelada. Quando o orc erguer o martelo, saia da marca antes do impacto. Também vale vencer o orc.");
  if(p.bell61===1)return dialog(title,"Uma carroça espera na névoa. No bronze, uma inscrição de Ivo.<br><br>“Um toque pra quem perdeu a estrada.”",[
    ["Tocar sino",()=>{
      if(!nearBell61()||p.bell61!==1)return;
      p.bell61=2;
      return ()=>{bellSound61();say("O sino ecoa • volte à aldeia a oeste")};
    }]
  ]);
  if(p.bell61===2)return dialog(title,"Do outro lado do rio, Lia responde com um assobio. Volte à Aldeia da Névoa, a oeste, para escolher sua parte.");
  dialog(title,"✓ A carroça chegou.<br><br>"+cargoStory61());
}
function villageBell61(){
  if(!nearVillage61())return;
  const title="O sino da travessia";
  if(p.bell61===2){
    const ore=p.ridge.smith>=3?"fio já no máximo":"reforce o fio (+4 de ataque)";
    return dialog(title,"“Ouvi as rodas logo depois do sino!” Lia abre dois cestos. “Escolha um. O outro fica na aldeia.”<br><br>Na bancada a sudeste<br>2 minérios • "+ore+"<br>2 peixes • prepare uma poção",[
      ["Receber minério",()=>claimCargo61("ore")],
      ["Receber peixe",()=>claimCargo61("fish")]
    ]);
  }
  const hint=p.bell61===0?"A carroça precisa de um sinal. Vá à ponte a leste. Desvie do martelo ou vença o orc e toque o sino.":
    p.bell61===1?"Atravesse a ponte a leste. O sino fica ao norte, na outra margem.":
    "✓ Travessia concluída";
  dialog(title,cargoStory61()+"<br><br>"+hint);
}
