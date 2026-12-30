// Toque único do bronze, disparado só depois de gravar a interação.
function bellSound61(){
  if(!mixer||!master||p.mute)return;
  const at=mixer.currentTime;
  for(const [frequency,level,end] of [[587,.073,1.52],[1209,.037,.91],[1625,.024,.49],[2637,.013,.22]]){
    const wave=mixer.createOscillator(),volume=mixer.createGain();
    wave.frequency.value=frequency;
    volume.gain.setValueAtTime(0,at);
    volume.gain.linearRampToValueAtTime(level,at+.005);
    volume.gain.exponentialRampToValueAtTime(.0001,at+end);
    wave.connect(volume);volume.connect(master);
    wave.start(at);wave.stop(at+end+.004);
  }
}
