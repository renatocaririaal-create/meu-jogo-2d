// A mesma fita liga o autômato, o livro da guarda e as cartas de Nina.
function lesson69(n){
  return n===2?"Gume · +3 de dano no contra-ataque":"Égide · +10 de vida máxima";
}
function victory69(){
  if(p.drill69>=2)return dialog("Guarda da Coroa","O autômato reconhece o selo na sua fita e bate continência. A carta de Nina continua na Biblioteca.<br><br>✓ "+lesson69(p.drill69));
  dialog("Guarda da Coroa","Ao segundo contra-ataque, o autômato faz uma reverência. Da boca de bronze sai uma fita com dois furos. No verso, em letra miúda, lê-se “Passei três invernos tentando. — Nina”.<br><br>Vá à Biblioteca, a oeste do tapete. Fale com Cora e escolha <strong>Guarda da Coroa</strong>.");
}
function guardLetter69(){
  if(!atLibrary62())return;
  const title="Guarda da Coroa";
  if(!p.drill69)return dialog(title,"Cora mostra uma fita de papel. “Minha irmã Nina foi a primeira a furar a fita duas vezes. Quer tentar? Vá ao Arsenal, a leste do tapete. Esquive e contra-ataque duas vezes. Depois volte aqui.”",[],()=>libraryTalk);
  if(p.drill69===1)return dialog(title,"Cora encaixa os dois furos nos pinos do livro da guarda. “Nina deixou duas lições. Qual delas vai levar pra estrada?”<br><br>Escolha uma melhoria permanente.",[
    [lesson69(2),()=>()=>confirmGuard69(2)],
    [lesson69(3),()=>()=>confirmGuard69(3)]
  ],()=>libraryTalk);
  const edge=p.drill69===2;
  const letter=edge?"Quando o machado do salteador ficou preso na tábua, meu golpe de volta acertou a corda da ponte levadiça. A guarda passou. Até hoje o capitão acha que eu mirei na corda.":"A ponte cedeu. Segurei a corda com as duas mãos até o último recruta subir. Ele me mandou um par de luvas. Servem direitinho.";
  dialog(title,"Cora abre a carta presa à lição. “Agora leia o que ela escreveu pra você.”<br><br>“"+letter+"”<br>— Nina<br><br>✓ "+lesson69(p.drill69),[],()=>libraryTalk);
}
function confirmGuard69(n){
  if(!atLibrary62()||p.drill69!==1)return;
  dialog("Guarda da Coroa","Cora ergue o selo. “Depois que eu marcar a fita, não dá pra trocar.”",[
    ["Confirmar "+lesson69(n),()=>claim69(n)?guardLetter69:null]
  ],()=>guardLetter69);
}
