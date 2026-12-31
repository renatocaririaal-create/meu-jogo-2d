// Dina continua no cais para que o acesso à barca não dependa do relógio.
function watchDina64(){
  if(p.beacon&&p.signal64===3)return "carta";
  if(p.beacon||p.time<6||p.time>=18)return "vigia";
  return "sonda";
}
function watches64(){
  return (p.tide?dinaMemory70():"")+signalMemory64();
}
function signalMemory64(){
  if(!p.beacon)return watchDina64()==="sonda"
    ?"Se o chumbo volta seco, a quilha raspa. Me dá mais um palmo."
    :"À noite eu conto as ondas. Sem farol, não arrisco a tripulação.";
  return [
    p.harbor?"Inês viu três vigias. Na volta a Lúmen, responda pelo farol. Comece pelo meio. ":"Inês viu três vigias. Vou segurar o leme. Responda pelo farol a oeste, começando pelo meio.",
    "Já vi o lampejo do meio. Agora é a vez da luz da esquerda.",
    "Meio, esquerda… Falta a da direita. Ainda dá tempo de voltar ao farol.",
    p.harbor?"Levei a Inês o desenho das luzes. Agora ela quer uma cópia em cada barco."
      :"O barco passou! Desenhei a sequência pra Inês. Se eu perder a voz no vento, as luzes falam."
  ][p.signal64];
}
function inesWatch64(){
  if(!p.beacon)return "";
  if(p.signal64===3)return "Dina acertou. Vou pintar os três sinais em cada leme. ";
  return p.signal64?"Ainda falta luz no aviso de Lúmen. Dina segura o leme. ":"Dina espera uma resposta no farol de Lúmen. ";
}
function dinaHands64(y){
  const duty=watchDina64(),wave=stillPort70()?0:Math.sin(t*2.1);
  g.save();g.translate(-43,y);
  if(p.buoy70>=2){g.save();dinaRope70();g.restore()}
  if(duty==="sonda"){
    // Sonda de chumbo e marcações do cabo.
    const end=1+wave*4;
    box(-13,-15,1,15+end,"#fff1ba");
    for(let j=0;j<3;j++)box(-14,end-4*j,3,1,"#ce633b");
    ellipse(-12.5,end,2.6,3,"#3b4566");
    ellipse(-12.5,end-1,1.6,1,"#bfe8f0");
  }else if(duty==="vigia"){
    g.translate(-10,-13);g.rotate(.09*wave);
    shape("M-2 0V-5Q-4 -10 -6 -5V0",null,ink,1);
    shape("M-8 -3H0L-1 6H-7Z","#c47e37",ink,1);
    box(-6.5,-1,5,5,"#fff6a6");
    glow(-4,1,9+wave,"#ffda7177");
  }else{
    g.translate(-2,-10);g.rotate(-.15+wave*.08);
    shape("M-8 -5L8 -4L7 4L-7 4Z","#ffe5a8",ink,.8);
    for(let j=-1;j<=1;j++)ellipse(4*j,j===0?-2:1,1.4,1.4,"#985131");
  }
  g.restore();
}
