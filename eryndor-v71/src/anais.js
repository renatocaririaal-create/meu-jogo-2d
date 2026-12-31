// A folha presa à lombada muda com os informes da feira, sem criar outra missão.
function libraryTalk(){
  const path=secretPath();
  const clue=path?"O selo reconhece sua classe. <strong>"+path+"</strong>.":
    "A carta de Iara, uma escolha em Solária e quatro talentos revelam uma classe secreta.";
  dialog("Biblioteca",coraNews62()+"<br><br>"+clue+"<br><br>O Arsenal fica a leste, do outro lado do tapete.",[
    ["Guarda da Coroa",()=>guardLetter69],
    ["O céu partido",()=>libraryStar62],
    ["Ler carta de Tova",()=>readMoonLetter]
  ]);
}
function readMoonLetter(){
  const a=p.vale;
  let note;
  if(!a.fair)note="O moleiro moeu o trigo. Duas casas acenderam os fornos. E eu aqui na Feira da Lua, de lenço erguido, esperando alguém que abra caminho.";
  else if(a.fair===1){
    if(hasWin(4)&&hasWin(5))note="Baixei o lenço! As rodas voltaram a cantar. Se vir quem limpou a estrada, mande de volta à feira. Ainda tenho o frasco pra entregar.";
    else if(hasWin(4))note="O moinho já deu passagem. Mas o goblin espera antes da última casa. Não vou arriscar o carroceiro.";
    else if(hasWin(5))note="A última casa deu sinal. Ainda vejo brasas perto da primeira. O cogumelo ficou logo depois do moinho.";
    else note="Um cogumelo de brasa perto do moinho e um goblin antes da última casa. O carroceiro quer passar mesmo assim. Escondi a rédea.";
  }else note="Duas sacas entregues. Na volta, achei um pão quente no fundo do carro. Vai uma migalha dentro da carta pra provar.";
  dialog("Rota da Lua","<i>Ao arquivo da Coroa, da Feira da Lua</i><br><br>“"+note+"”<br><br>— Tova",[],()=>libraryTalk);
}
