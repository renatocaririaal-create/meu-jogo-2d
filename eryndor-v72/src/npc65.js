// Ida e volta só no intervalo em que os dois ficam no posto da manhã.
// A entrega muda a tarefa, nunca a posição de alguém em plena conversa.
const windJobs65=[
  ["","Medindo o linho","Orientando a colheita","Repondo ataduras"],
  ["","Conferindo o correio","Desenhando as folhas","Imprimindo avisos"]
];
function windResident65(r){
  if(!p.wind65||r.i>1||p.time<8||p.time>=10)return r;
  const here=[r.x,r.y,r.task];
  const duty=workShift([[8,...here],[8.5,r.i?674:174,345,windJobs65[r.i][p.wind65]],[10,...here]]);
  return {...r,...duty};
}
function windMemory65(i){
  if(!p.wind65||i>1)return "";
  const line=i===0?[
    "", "Iara solta a fita do avental. “Esse nó… é da Sena?”",
    "“Os dois voltaram pra colher. Um deles só me traz mato. Guardo assim mesmo.”",
    "Iara dobra uma tira de linho. “Mando sempre uma a mais pra caixa do sino. Por via das dúvidas.”"
  ]:[
    "", "“Dois nós? Iara vai entender. Primeira vila a oeste. Vai!”",
    "“A Iara pediu desenhos de cada erva. E uma folha só pro que faz mal.”",
    "“Escrevi o aviso da caixa em três línguas. No fim, desenhei um sino e duas badaladas.”"
  ];
  return "<br>"+line[p.wind65];
}
