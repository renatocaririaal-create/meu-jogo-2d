// A memória vem da partida. As paradas e os trajetos continuam os mesmos.
function eclipseStage67(){
  return p.alloy67?4:Number(hasWin(0))+2*Number(hasWin(2));
}
const eclipseDuty67=[
  [null,
    ["Recolhendo avisos da Cripta","Marcando o Templo"],
    ["Recolhendo avisos do Templo","Marcando a Cripta"],
    ["Conferindo as duas rotas","Escrevendo para Ravi"],
    ["Testando a bússola","Anotando o rumo da agulha"]],
  [null,
    ["Desenhando a asa polar","Mostrando o risco da asa"],
    ["Medindo a curva do ferrão","Mostrando o molde do anel"],
    ["Ajustando dois moldes","Conferindo os encaixes"],
    ["Polindo a liga do eclipse","Exibindo a amostra"]]
];
function eclipseResident67(r){
  if(r.i<2||r.i>3||r.walk)return r;
  const jobs=eclipseDuty67[r.i-2][eclipseStage67()];
  if(!jobs)return r;
  const sena=r.i===2;
  if(r.task===(sena?"Medindo a estrada":"Na forja"))return {...r,task:jobs[0]};
  if(r.task===(sena?"Esperando a patrulha":"Na feira"))return {...r,task:jobs[1]};
  return r;
}
function eclipseMemory67(i){
  if(i!==2&&i!==3)return "";
  const stage=eclipseStage67();
  if(!stage)return "";
  const line=i===2?[
    "", "“Risquei o morcego da lista. No Templo, dê um passo pro centro do anel do escorpião.”",
    "“Risquei o escorpião. Na Cripta, o morcego mira adiante. Mude de rumo quando vir a marca.”",
    "“O morcego e o escorpião, no mesmo relatório! Ravi vai querer ouvir isso de você, em Solária.”",
    "“Minha agulha dança quando você passa. É a liga do eclipse, aposto.”"
  ]:[
    "", "“Você escapou das asas da Cripta. Agora quero ver a curva do ferrão do Templo.”",
    "“O ferrão do Templo faz um arco perfeito. Falta a asa do morcego da Cripta.”",
    "“A asa e o ferrão… Olhe como as duas curvas se encaixam.”",
    "“Lembra das duas curvas? Na liga do eclipse, nem dá pra ver a emenda.”"
  ];
  return "<br>"+line[stage];
}
