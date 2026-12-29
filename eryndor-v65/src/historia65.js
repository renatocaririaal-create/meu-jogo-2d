// O bilhete é independente da bandeira do canal e da carta da escola.
function atWindNote65(){
  return p.vale.zone===7&&roadStop()==="Mirante";
}
function windNote65(){
  if(!atWindNote65())return;
  const route="<br><br><strong>Vila do Trevo</strong> • Suba até a estrada e vire à direita rumo a Aster. Procure Iara na primeira vila.";
  const lines=[
    "O vento bate uma tira de papel contra o sino. Há dois nós no fio.",
    "Você abre o papel outra vez. A tinta borrou sob o segundo nó.",
    "Dois fios verdes balançam no sino. Um bilhete de Iara diz “Os dois já andam. Até me ajudaram a colher a próxima leva.”",
    "Penduraram uma caixa de socorro junto ao sino. Na tampa, duas assinaturas tortas e um aviso de Iara. “Quem usar o último pano, toque duas vezes.”"
  ];
  const note="<br><br>“Iara, dois feridos no Mirante. Acabou o pano limpo. — Sena”";
  const take=()=>{
    if(!atWindNote65()||p.wind65!==0)return;
    p.wind65=1;
    return ()=>say("Iara • Siga ao norte e depois a leste");
  };
  dialog("O recado do vento",lines[p.wind65]+(p.wind65<2?note+route:""),
    p.wind65===0?[["Guardar bilhete",take]]:[],()=>openStop());
}
function atWindIara65(){
  return p.vale.zone===1&&dist(p,resident(0))<70;
}
function windTalk65(){
  if(!atWindIara65()||p.wind65!==1)return;
  const choose=n=>()=>{
    if(!atWindIara65()||p.wind65!==1)return;
    return windReward65(n);
  };
  const reminder=p.herb===3?"Uma folha do herbário marca o capítulo de primeiros socorros. ":p.vale.letter===3?"O livro da turma fica aberto sobre o banco. ":"";
  dialog("Iara • Dois nós",reminder+
    "Iara conta os nós com o polegar e rasga a barra do avental. “Dois. A Sena sempre dá um nó por ferido. Levo os panos agora. O que você quer pela viagem?”<br><br>"+
    windOffer65()+"<br><br>Escolha uma vez. Depois, volte ao sino para saber dos feridos.",
    [["Receber ervas",choose(2)],["Receber moedas",choose(3)]],
    ()=>{if(atWindIara65())visitVale(resident(0))});
}
