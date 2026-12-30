const suites={},encoded={};
let mixer,master,theme=-1,nextTheme=0,nextAmbient=0,nextThunder=0,song;
function loadSuite(name,b64){encoded[name]=b64;if(mixer)decodeSuite(name)}
function decodeSuite(name){
  const data=Uint8Array.from(atob(encoded[name]),ch=>ch.charCodeAt(0));
  delete encoded[name];
  mixer.decodeAudioData(data.buffer).then(buffer=>{suites[name]=buffer}).catch(()=>say("Não foi possível abrir o áudio"));
}
function unlockSound(){
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio||p.mute)return;
  if(!mixer){
    mixer=new Audio({latencyHint:"interactive"});master=mixer.createGain();master.gain.value=.76;master.connect(mixer.destination);
    prepareActions();
    setTimeout(()=>{for(const name of Object.keys(encoded))decodeSuite(name)},0);
  }
  if(mixer.state==="suspended"||mixer.state==="interrupted")mixer.resume().catch(()=>{});
}
addEventListener("pointerdown",unlockSound,true);
addEventListener("keydown",unlockSound,true);
document.addEventListener("visibilitychange",()=>{
  if(!mixer)return;
  if(document.hidden)mixer.suspend();else unlockSound();
});
function soundMenu(){
  dialog("Som","A trilha acompanha a região. Use o primeiro toque para iniciar o áudio.",[[p.mute?"Ativar áudio":"Silenciar",()=>{
    p.mute=!p.mute;if(!p.mute)unlockSound();
    if(master)master.gain.value=p.mute?0:.76;
  }],[p.quietSteps?"Ativar passos":"Silenciar passos",()=>{p.quietSteps=!p.quietSteps;return soundMenu}]],bag);
}
function playSlice(name,index,length,level,span){
  if(!mixer||!suites[name]||p.mute)return;
  const s=mixer.createBufferSource(),gain=mixer.createGain(),now=mixer.currentTime;
  s.buffer=suites[name];s.connect(gain);gain.connect(master);
  const edge=name==="temas"?.48:.02;
  gain.gain.setValueAtTime(0,now);
  gain.gain.linearRampToValueAtTime(level,now+edge);
  gain.gain.setValueAtTime(level,now+length-edge);
  gain.gain.linearRampToValueAtTime(0,now+length);
  s.start(now,index*span,length);return s;
}
function soundFX(i){return playSlice("efeitos",i,1.96,({3:1.2,4:.45,5:1,6:1.8,8:.52,9:.46})[i],2)}
function regionScore(){
  if(p.harbor)return 3;if(p.coast)return 2;if(p.inCave)return 7;
  if(p.vale.zone===8&&p.x>1000&&p.y>590&&!(p.ridge.wins&32))return 12;
  return [0,4,8,9,5,10,6,1,11,14,13][p.vale.zone];
}
function groundSound(){
  // O calçamento é mais estreito nas duas saídas da feira.
  if(p.vale.zone===1){
    const dx=Math.abs(p.x-2190);
    if(dx<=305 && Math.abs(p.y-352)<=49-23*(dx/305)**7)return 2;
  }
  if(room||p.vale.zone===10||p.inCave||[2,3,5,9].includes(p.vale.zone)||(!p.vale.zone&&!p.coast&&!p.harbor&&dist(p,{x:320,y:350})<48))return 2;
  if(p.harbor||p.vale.zone===8&&p.x>837&&p.x<964||p.vale.zone===7&&p.x<178&&p.y<390||!p.vale.zone&&!p.coast&&p.x>565&&p.x<680)return 1;
  return 0;
}
function soundStep(){
  if(!mixer||mixer.state!=="running"||p.mute)return;
  const now=mixer.currentTime,score=regionScore();
  if(suites.temas&&(score!==theme||now>=nextTheme)){
    if(song&&score!==theme)song.stop();
    song=playSlice("temas",score,9.99,.24,10);theme=score;nextTheme=now+9.58;
  }
  if(paused()||crossing)return;
  if(room||p.inCave||[2,3,5,9,10].includes(p.vale.zone))return;
  const rain=weatherName()!=="Limpo";
  if(now>nextAmbient){soundFX(rain?3:dark()>.45?6:5);nextAmbient=now+(rain?1.87:5+Math.random()*4)}
  if(weatherName()==="Tempestade"&&now>nextThunder&&t%9<.9){nextThunder=now+7;soundFX(4)}
}
