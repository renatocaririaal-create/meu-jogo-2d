// O astrolábio só fica livre depois da luta, inclusive no duelo diário.
function nearStar62(){
  return p.vale.zone===5&&p.bruma.wins===7&&!valeFoes.length&&Math.hypot(p.x-690,p.y-343)<55;
}
function atLibrary62(){
  return p.vale.zone===10&&ridgeNear()==="Biblioteca";
}
// Saída manual e saída pelo mapa usam a mesma limpeza de combate.
function leaveSky62(){
  if(p.vale.zone===5&&!crossing)depart(4,550,645,"Coroa de Bruma");
}
function enterSky62(){
  if(p.vale.zone!==4||crossing||brumaTarget()!=="Câmara")return;
  if((p.bruma.wins&3)!==3)return say("Vença as duas sentinelas");
  depart(5,96,343,"Observatório de Vésper");
}

// Deslocamento relativo ao herói. A aproximação e a volta não dependem dos FPS.
let skyOffset62=0,skyTime62=-1;
function skyCenter62(){
  const dt=t-skyTime62;
  skyTime62=t;
  const room=Math.max(0,vw/2-46);
  const gap=valeFoes.length?valeFoes[0].x-p.x:0;
  const aim=clamp(gap*.5,-room,room);
  skyOffset62+= (aim-skyOffset62)*(dt<0||dt>.3?1:1-Math.exp(-dt*11));
  return p.x+clamp(skyOffset62,-room,room);
}
function castleGoal62(){
  if(drill69)return courtGoal69(drill69);
  if(p.drill69===1)return atLibrary62()?"Cora · escolha o prêmio":p.y>482?"Biblioteca ↖":"Biblioteca ←";
  if(p.star62===1){
    if(!p.bruma.oath)return "Juramento · Saída ↓";
    return atLibrary62()?"Fale com Cora":p.y>482?"Biblioteca ↖":"Biblioteca ←";
  }
  const vila=typeof nextTown73==="function"&&nextTown73();
  if(vila){
    if(!p.sinal73)return atLibrary62()?"Leia a carta":p.y>482?"Biblioteca ↖":"Biblioteca ←";
    return p.y>482?"Saia do castelo":townName73(vila)+" · Saída ↓";
  }
  if(atLibrary62())return p.star62===2?(p.sinal73===2?"Releia a carta":"Leia a carta"):"Biblioteca";
  if(ridgeNear()==="Arsenal")return "Arsenal";
  return "Trono ↑ · Saída ↓";
}
function castleGuide62(){
  const vila=typeof nextTown73==="function"&&nextTown73();
  const hint=vila?signalRoute73(vila)+"<br>Saia ao sul para chegar às vilas.":
    p.star62===2?"A carta de "+recipientCora62()+" está na biblioteca. Lente de Vésper · +3 na base do pulso.":
    p.star62===1?(p.bruma.oath?"Leve a lente para Cora, na ala oeste.":"Saia ao sul. Na Guilda, escolha a vila que receberá a luz."):"Cora procura uma lente. O observatório fica ao sul da Guilda, em Bruma.";
  dialog("Castelo da Coroa","← Biblioteca · Trono ↑ · Arsenal →<br>↓ Saída para Bruma<br><br>"+hint,
    [["Selos de Bruma",brumaMenu],["Guia da Serra",ridgeGuide],["Mapa das estradas",roadMap]]);
}
