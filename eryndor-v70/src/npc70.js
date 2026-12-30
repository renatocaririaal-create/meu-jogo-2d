// Luz guarda o lado oeste da lanterna desde a aceitação da missão.
// Assim o acendimento da terceira chama não a desloca no meio da cena.
const guardLuz70=[
  [0,620,380,"Vigília"],[5,627,365,"Pavio"],[10,632,395,"Areia"],
  [16,619,401,"Abrigo"],[19,620,380,"Vigília"]
];
function luzMemory70(){
  if(p.tide===1){
    const lit=litCount();
    if(lit===3)return "Aqui dá pra respirar. Quando ele errar e a joia azul brilhar, ataque! ";
    if(!lit)return "Eu cuido do pavio. Você acende as três lanternas? ";
    if(lit===1)return p.lamps&4?"As outras duas ficam à esquerda. ":"Uma acesa! A última fica aqui à direita. ";
    return !(p.lamps&4)?"Só falta a lanterna aqui à direita. ":
      !(p.lamps&2)?"Só falta a do meio, à esquerda. ":"Só falta a primeira, perto de Inês. ";
  }
  if(p.tide>=2)return [
    "Vi uma boia de nó azul no alto da praia, à direita. ",
    "Esse sino é de Dina. Leve ao cais de Lúmen. ",
    "Vi o bote buscar dois pescadores. Ainda tem um chapéu no leme de Dina! ",
    "Um toque e lá foram as telhas. Nem a chuva alcançou a barca! "
  ][p.buoy70]||"";
  return "";
}
function dinaMemory70(){
  if(p.tide===1&&litCount()===3)return "Ouço as pinças daqui. Deixei a passagem livre pra quem precisar recuar. ";
  if(p.tide<2)return "";
  return [
    "Depois que o Casco-Rei caiu, a maré trouxe de volta uma boia de nó azul. ",
    p.harbor?"Meu sino! Vamos até Lúmen. Tenho rebites no cais. ":"Reconheço esse nó. Abra “Sino das Andorinhas” pra me mostrar a boia. ",
    "Três toques chamam o bote. Ainda guardo o chapéu daquele pescador. ",
    "Um toque pra carga. O padeiro já pediu lugar pra mais farinha. "
  ][p.buoy70]||"";
}
// Dina ensaia o código com o cabo livre, sem tirar a sonda ou a carta da mão.
function dinaRope70(){
  const count=p.buoy70===2?3:1;
  const beat=stillPort70()?2:t%3;
  let pull=0;
  for(let i=0;i<count;i++){
    pull=Math.max(pull,1-Math.abs(beat-.3-i*.55)*5);
    box(14,-26+i*4,5,2,"#ffe6ac");
  }
  g.translate(16,-10+pull*5);
  box(-1,-18,2,20,"#533339");
  shape("M0 0Q-10 -7 -5 1L0 3Q10 -6 5 2L0 3L4 8L-1 6L-5 8Z","#50d6e2",ink,1);
  ellipse(-3,-2,3,3,"#ffc294");
}
