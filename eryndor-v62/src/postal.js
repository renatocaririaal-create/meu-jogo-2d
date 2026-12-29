// O alvo que aparece na tela é também o validado ao tocar.
const lostBag59={x:795,y:290};
function atBag59(){
  return p.vale.zone===6&&p.post59<2&&dist(p,lostBag59)<43;
}
function atPost59(){
  return p.vale.zone===7&&dist(p,courier59())<49;
}
function cartNear59(){
  return p.vale.zone===7&&incident&&!incident.fight&&dist(p,incident)<39;
}
function postTalk59(){
  if(atBag59())return bagStory59();
  if(!atPost59())return;
  if(!cartNear59())return postStory59();
  // O jogador pode escolher o serviço mesmo quando os dois alvos coincidem.
  dialog("Parada das Estradas","Dora encostou a carroça junto ao correio.",[
    ["Falar • Dália",()=>()=>postStory59()],
    ["Caravana",()=>()=>tradeCart()]
  ]);
}

// A patrulha simula as caçadas mesmo enquanto o jogador ainda está em Elden.
// Uma única aproximação reativa a toca já vazia, sem criar outro ID ou curar fera viva.
let denRetry59=0;
function stirDen59(){
  if(t<denRetry59||p.post59!==1||p.den59||dist(p,lostBag59)>106)return;
  const wolf=p.company.beasts[3];
  if(!wolf||wolf.zone!==6||wolf.kind>=0)return;
  const wasDown=wolf.hp<=0, before=wasDown?{...wolf}:null;
  p.den59=true;
  if(wasDown)Object.assign(wolf,wolf.home,{hp:wolf.life,wait:.65,down:0,warn:0,
    pineLand:0,pineOpen:0,flash:0,prey:-2,assist:null});
  if(!save()){
    denRetry59=t+4; p.den59=false;
    if(wasDown){
      for(const key of Object.keys(wolf))if(!(key in before))delete wolf[key];
      Object.assign(wolf,before);
    }
    return;
  }
  if(wasDown)say("Um rosnado entre os pinheiros");
}
