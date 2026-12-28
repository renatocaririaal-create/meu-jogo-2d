// Horários e pontos fixos mesmo ao mudar de etapa durante uma conversa.
function schoolResident(r){
  if(p.vale.letter!==3||r.i>1)return r;
  const done=p.herb===3;
  const schedule=r.i===0?[
    [0,160,306,"Em casa"],
    [6.5,140,325,done?"Preparando ataduras":"Preparando a aula"],
    [11,206,365,done?"Ensinando primeiros socorros":"Observando o jardim"],
    [15,177,339,p.herb===2?"Esperando seu relato":"Corrigindo cadernos"],
    [18,135,335,"Guardando os livros"],
    [20,160,306,"Em casa"]
  ]:[
    [0,660,306,"Em casa"],
    [7,637,321,"Ordenando os livros"],
    [12,696,351,done?"Encadernando o herbário":"Copiando as gravuras"],
    [16,674,337,"Despachando cartas"],
    [20,660,306,"Em casa"]
  ];
  return {...r,...workShift(schedule)};
}
function schoolLine(i){
  if(p.vale.letter!==3||i>1)return "";
  const lines=i===0?[
    "“Hoje vou fechar os livros. Quero ver se a turma sabe ler o jardim.”",
    "“Olha as asas. Em qual flor elas param?”",
    "Iara abre o caderno numa folha em branco. “Mostra pra turma onde ela pousou.”",
    "“Lembra da tua aula? Hoje uma menina ensinou a técnica ao próprio pai.”"
  ]:[
    "“Mandei três gravuras pra Iara. A tinta borrou no caminho.”",
    "“Não confie nas cores da cópia. A abelha conhece o original.”",
    "“Achou a flor? Leve a notícia pra Iara, a oeste.”",
    "Nilo vira a primeira página. “A turma pediu que eu pusesse teu nome aqui.”"
  ];
  return lines[p.herb]?"<br>"+lines[p.herb]:"";
}
