// A terceira batida do Sino do Regresso continua sem explicação.
function hammerRecovered(){
  if(p.caveQuest!==3||p.hammer!==1)return;
  dialog("O cabo de freixo",
    "A garra de ferro se abre. No cabo do martelo, sete riscos e um nome quase gasto. <i>Ivo.</i><br><br>Saia da mina pela esquerda. Procure Ivo na entrada oeste da ponte de Elden.");
}
function hammerTalk(){
  if(p.caveQuest!==3)return;
  const effect="<strong>Rebite da Ponte</strong><br>+8 de dano ao fechar o combo (3/3) com a arma.";
  if(p.hammer===0)return dialog("Ivo • A escora",
    "Ivo enfia a bota numa fresta entre as tábuas. “Pisa aqui que eu te mostro. Viu como cede? O autômato da Mina dos Ecos levou meu martelo pra consertar os trilhos. Tiraram os trilhos. Esqueceram de avisar o coitado.”<br><br>“Lá no fundo, se o primeiro golpe te pegar em cheio, vem outro. Defende ou sai do círculo. A garra emperra.”");
  if(p.hammer===2)return dialog("Ivo • A primeira travessia",
    "Ivo tira a bota da tábua. Um menino cruza a ponte aos pulos. A madeira nem range.<br><br>“Devagar, rapaz! …Tá bom, mais uma vez.”<br><br>"+effect);
  if(p.hammer!==1)return;
  dialog("Ivo • Sete riscos",
    "“Esse cabo de freixo… Um risco pra cada um de nós. O meu é esse torto.” Ivo encaixa a unha no último sulco.<br><br>“Tenho dois rebites. Um pra tábua. O outro vai na tua arma.”<br><br>"+effect,
    [["Entregar martelo",()=>{
      if(!claimHammer())return;
      return ()=>dialog("A terceira pancada",
        "Ivo firma a tábua com duas pancadas. Na terceira, prende o rebite à sua arma.<br><br>"+
        (p.chime===2?"“Igualzinho ao sino, lembra?” Debaixo da ponte, alguma coisa bate uma quarta vez.":"Ele espera, o ouvido colado à madeira. “Hoje fui eu que respondi.”")+
        "<br><br>"+effect);
    }]]);
}
