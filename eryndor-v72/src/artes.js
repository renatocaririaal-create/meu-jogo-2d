// Técnicas compartilham a graduação da arma da forja, sem gerar itens vendáveis.
const disciplines=[
  ["Espada",46,.39,1,"Cortes amplos e estocada","M8 14 17 3l5-1-1 5-11 9M5 11l8 8M3 20l5-5m-6 4 3 3"],
  ["Adagas",32,.235,.67,"Golpes alternados de perto","M3 2l7 5v7L5 9ZM3 13l8-3M8 13l2 6M21 2l-7 5v7l5-5ZM21 13l-8-3M16 13l-2 6"],
  ["Arco",172,.62,1.14,"Flecha rápida em um alvo","M4 4Q20 2 20 20L4 4M3 21 21 3M14 3h7v7"],
  ["Cajado",134,.78,1.03,"Explosão mágica em área","M3 21 14 10M17 2l5 5-5 5-5-5Z M6 4v5M3.5 6.5h5M16 16v5M13.5 18.5h5"]
];
if(!Number.isInteger(p.art)||!disciplines[p.art])p.art=0;
let guardStart=-10,counterEnd=-10,projectile=null,landingShot=null,finishes=[];
const guarding=()=>t-guardStart<.62;
if(!Number.isInteger(p.reserve)||!disciplines[p.reserve]||p.reserve===p.art)
  p.reserve=p.art===0?2:0;
function equipArt(i){
  if(i!==p.art){p.reserve=p.art;p.art=i}
}
function swapWeapon(){
  if(paused()||crossing||room||p.coast)return;
  equipArt(p.reserve);
  if(!save()){
    equipArt(p.reserve);
    say("Não foi possível salvar a troca.");
    return;
  }
  // O projétil em voo conserva sua técnica e a recarga continua correndo.
  swing=null;chain=0;syncArt();
  say(disciplines[p.art][0]+" em uso");
}
$("swap").onclick=swapWeapon;
function syncArt(){
  const backup=disciplines[p.reserve];
  $("swap").setAttribute("aria-label","Trocar para "+backup[0]);
  $("swap").querySelector("path").setAttribute("d",backup[5]);
  const a=disciplines[p.art];
  $("hit").setAttribute("aria-label",a[0]);
  $("hit").querySelector("path").setAttribute("d",a[5]);
}
syncArt();
function artMenu(){
  dialog("Artes de combate","<strong>"+disciplines[p.art][0]+"</strong> · "+disciplines[p.art][4]+
    "<br>Reserva · "+disciplines[p.reserve][0]+". O botão ⇄ ou R alterna as duas últimas armas. Todas usam a forja.<br><br>Toque no escudo ou pressione F antes do impacto. Uma defesa perfeita evita o dano e deixa o próximo ataque mais forte por "+(p.eve===6?"2,5":"1,5")+" s.",
    disciplines.map(([name,range,delay],i)=>[name+" · alcance "+range+" · "+delay.toFixed(2).replace(".",",")+" s",()=>{
      equipArt(i);return ()=>{swing=null;chain=0;syncArt();say(name+" em uso")};
    }]),bag);
  $("card").classList.add("disciplines");
  [...$("card").querySelectorAll("button")].slice(0,4).forEach((el,i)=>{
    el.classList.toggle("selected",p.art===i);
    el.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+disciplines[i][5]+'"/></svg>');
  });
}
function blockNow(){
  if(paused()||crossing||room||p.coast||dashTime>0||t-guardStart<1.35)return;
  guardStart=t;swing=null;held=false;keys[" "]=0;
  answerChime();
}
$("guard").onpointerdown=blockNow;
function incoming(amount){
  if(dashTime>0)return 0;
  if(!guarding())return guard71(lunaGuard(foxAbsorb(amount)));
  if(t-guardStart<=.22){
    counterEnd=t+(p.eve===6?2.5:1.5)+(p.bruma.lights===3?.5:0)+(p.temper66===2?.6:0);cd=0;
    if(p.chime===2&&lastChimeGuard!==guardStart){lastChimeGuard=guardStart;magic=Math.max(0,magic-1)}
    say("Defesa perfeita · ataque agora!");
    playAction(7,1.32,.68);
    return 0;
  }
  playAction(7,.74,.48);
  return guard71(lunaGuard(foxAbsorb(Math.ceil(amount*.3))));
}
function guard71(amount){
  return amount>0&&p.semente71===3?Math.max(1,amount-1):amount;
}
function defenseHUD(){
  const b=$("guard");
  b.hidden=!!room||p.coast;$("swap").hidden=b.hidden;
  b.classList.toggle("ready",guarding());
  b.style.opacity=t-guardStart<1.35&&!guarding()?.43:1;
  $("hit").classList.toggle("riposte",counterEnd>t);
}
function battleScene(){return room?"sala":p.harbor?"porto":p.coast?"costa":p.inCave?"mina":p.vale.zone}
function launchShot(art,range){
  const aim=swing.target,a=swing.angle,d=aim?Math.min(range,dist(p,aim)):range;
  const x=p.x+Math.cos(a)*d,y=p.y+Math.sin(a)*d;
  projectile={art,x,y,from:{x:p.x,y:p.y},a,start:t,delay:.075+d/(art===2?720:470),
    scene:battleScene(),counter:swing.counter};
  if(aim&&p.vale.zone===8&&[0,1].includes(aim.id)&&valeFoes.includes(aim)&&
      !aim.wind&&aim.wait>0&&aim.hp>0&&d>65&&t>=(aim.evadeAt||0)){
    aim.evadeAt=t+6;aim.evade=.18;aim.side=a+Math.PI/2;
  }
}
function tickShot(){
  if(!projectile)return;
  if(crossing||projectile.scene!==battleScene()){projectile=null;return}
  if(t-projectile.start<projectile.delay)return;
  const shot=projectile;projectile=null;
  landingShot=shot;strike=null;
  try{
    dispatchHit(false,dist(p,shot)+40);
    if(shot.art===3)finishes.push({x:shot.x,y:shot.y,start:t,scene:shot.scene,burst:true});
  }finally{landingShot=null}
}
function drawTechnique(a,skin){
  const art=swing.art;
  g.save();g.translate(0,-12);g.rotate(swing.angle);
  const force=a.force;
  if(art===1){
    for(const side of [-1,1]){
      const forward=(swing.kind===1?-1:1)===side||a.thrust;
      g.save();g.translate(5+(forward?11*force:0),side*5);g.rotate(side*(forward?.8-1.45*force:.6));
      shape("M-6 -2H1V2H-6Z","#567ba0",ink,1);
      shape("M2 -2L16 0L2 2Z","#a1f4ff",ink,1);
      shape("M1 -4V4",null,"#ffbd57",2);ellipse(0,0,2,2,skin[2]);
      if(forward&&force>.3)shape("M16 0Q14 10 6 12L12 3Z","#fff4bfaa");
      g.restore();
    }
  }else{
    g.translate(8+force*3,0);
    shape("M-10 -2H0V2H-10Z","#5880a5",ink,1);
    if(art===2){
      shape("M-5 -14Q7 0 -5 14",null,ink,4);
      shape("M-5 -14Q7 0 -5 14",null,"#ffbf5b",2);
      shape("M-5 -14L"+(-10+force*7)+" 0L-5 14",null,cream,.8);
    }else{
      shape("M-6 0H16",null,ink,4);shape("M-6 0H16",null,"#f4af61",2);
      glow(16,0,12,"#9fe9ffcf");shape("M11 0L16 -5L22 0L16 5Z","#73fbff","#4c397f",1.2);
    }
    ellipse(0,0,2,2,skin[2]);
  }
  g.restore();
}
function combatEffects(){
  const scene=battleScene();
  if(guarding()){
    g.save();g.translate(p.x+5,p.y-9);
    glow(0,0,19,"#61f7ff88");
    shape("M0 -11L10 -7V0Q9 7 0 11Q-9 7 -10 0V-7Z","#284369",t-guardStart<.22?"#bcffff":"#ffca71",2);
    shape("M0 -7L4 0L0 6L-4 0Z","#88f9ff");g.restore();
  }
  const s=projectile;
  if(s&&s.scene===scene){
    const u=clamp((t-s.start)/s.delay,0,1);
    g.save();g.translate(s.from.x+(s.x-s.from.x)*u,s.from.y+(s.y-s.from.y)*u-13);
    g.rotate(s.a);
    if(s.art===2){
      shape("M-15 0H4",null,"#533633",3);shape("M-15 0H4",null,"#ffd792",1.4);
      shape("M-1 -3L7 0L-1 3ZM-11 0L-16 -3L-14 0L-16 3Z",cream);
    }else{
      for(let j=4;j>=0;j--)ellipse(-j*4,0,5-j,5-j,"#96faff88");
      glow(0,0,16,"#6fcfffff");ellipse(0,0,3,3,cream);
    }
    g.restore();
  }
  finishes=finishes.filter(o=>o.scene===scene&&t-o.start<.42);
  for(const o of finishes){
    const u=(t-o.start)/.42;
    g.save();g.translate(o.x,o.y-10);g.globalAlpha=1-u;
    if(o.burst){
      g.beginPath();g.arc(0,0,35*Math.sqrt(u),0,2*Math.PI);g.strokeStyle="#89f5ff";g.lineWidth=3;g.stroke();
    }else ellipse(0,8,17*(1-u),4*(1-u),"#52335196");
    for(let i=0;i<10;i++){
      const a=2.4*i,r=(o.burst?38:19)*u;
      g.save();g.translate(Math.cos(a)*r,Math.sin(a)*r-(o.burst?0:26*u));
      g.rotate(a+u*4);box(-2,-2,4,4,o.burst?"#aaffff":i%2?"#ffeab1":"#69cfff");g.restore();
    }
    g.restore();
  }
}
// Transientes curtos da corda e do cajado. Ruído filtrado, sem arquivos externos.
function launchSound(art){
  if(!mixer||p.mute)return;
  const bow=art===2,now=mixer.currentTime,duration=bow?.15:.28;
  const buf=mixer.createBuffer(1,Math.ceil(duration*mixer.sampleRate),mixer.sampleRate);
  const data=buf.getChannelData(0);
  let seed=83,phase=0,last=0;
  for(let i=0;i<data.length;i++){
    const u=i/data.length;
    seed=seed*16807%2147483647;
    last=last*.66+(seed/1073741824-1)*.34;
    phase+=Math.PI*2*(bow?155+246*Math.exp(-24*u):390+430*u)/mixer.sampleRate;
    const attack=Math.min(1,u*80),env=attack*Math.exp(-(bow?5:3.7)*u)*(1-u);
    data[i]=env*(last*.12+.046*Math.sin(phase)+.019*Math.sin(phase*(bow?2.07:1.52)));
  }
  const source=mixer.createBufferSource();source.buffer=buf;source.connect(master);source.start(now);
}
