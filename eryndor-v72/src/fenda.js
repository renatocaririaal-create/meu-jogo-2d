// Cada marca da jornada é derivada da partida, inclusive em saves antigos.
const campaign = () => [
  [p.q===4, "Restaurar o sino", quest()],
  [p.caveQuest===3, "Recuperar a runa", p.caveQuest===2?"Volte a Mira":p.caveQuest?"Entre na mina, no extremo leste":"Fale com Mira depois do sino"],
  [!!p.beacon, "Acender o farol", "Siga para oeste da praça até Lúmen e examine o farol com a runa."],
  [p.tide===3, "Salvar o porto", p.harbor?portGoal():"Saia ao sul de Elden e vire à esquerda para o cais."],
  [p.hunt===3, "Caçar as feras", huntHint()],
  [!!p.vocation, "Selar a fenda", "Fale com Mira e escolha sua classe."],
];
function huntHint(){
  if(p.q!==4)return "Restaure o sino para revelar as feras.";
  if(!(p.hunt&1))return "Javali • ao sul do segundo slime ↓";
  if(!(p.hunt&2))return "Mariposa • ao norte do guardião ↑";
  return p.stagWon?"Galhada de cinza • +8 de dano no contra-ataque.":"As duas feras foram vencidas. Procure o Cervo de Cinza ao sul da Raiz do Sol no Mapa de Elden.";
}
function readyToSeal(){
  return p.q===4 && p.caveQuest===3 && p.beacon && p.tide===3 && p.hunt===3;
}
function journey(){
  const steps=campaign(), count=steps.filter(row=>row[0]).length;
  const current=steps.find(row=>!row[0]);
  dialog("Guardiões da Fenda",'<strong>'+count+'/6 • '+(current?current[1]:"Fenda selada")+'</strong>'+
    '<div class="progress"><i style="width:'+count*100/6+'%"></i></div>'+
    (current?current[2]:"Elden está segura. Você pode continuar explorando e cumprir os contratos da guilda.")+
    '<div class="journey">'+steps.map(([done,title],i)=>'<span class="'+(done?"done":"")+'">'+(done?"✓ ":i+1+". ")+title+'</span>').join("")+'</div>'+
    'Nível '+p.lv+' • '+p.xp+' / '+nextLevel()+' XP'+(p.vocation?" • "+p.vocation:""),
    [["Mapa das estradas",roadMap],["Mapa e missões",()=>guide(journey)],["Bestiário",bestiary]]);
}
function bestiary(){
  dialog("Caderno de Yara",
    "<strong>Saltador</strong> · O salto mira o ponto vermelho. Saia da marca antes da queda ou defenda quando aparecer o escudo azul. A defesa perfeita expõe o Saltador por 1,35 s e corta a mira de Cuspidores e Batedores próximos. O Flanqueador de lâminas violetas espera a queda do parceiro. A seta indica o lado do pouso. Saia do círculo roxo. Ambos ficam vulneráveis ao errar. Acerte com a arma para causar +"+exposureBonus()+".<br><br><strong>Cuspidor</strong> · Desvie da semente verde. Atraia o Saltador ou Flanqueador para os cipós que brotam no chão e ataque enquanto estiver preso. O Batedor de Âmbar mira à frente de quem corre. Mude de direção. Se a semente cair em solo livre, pise nela antes dele para atordoá-lo. Se ele chegar primeiro, dispara de novo mais cedo. Toque no escudo quando o círculo ficar azul para devolver a semente. A verde prende o Cuspidor. A laranja atordoa também as feras comuns próximas ao Batedor.<br><br>"+
    "<strong>Orc do carvalho</strong> · O escudo reduz pela metade o dano frontal de arma enquanto ele prepara a martelada. O Pulso atravessa a guarda. Saia do leque e acerte com espada ou adagas pela lateral ou pelas costas para interromper o golpe e causar +8.<br><br>"+
    "<strong>Goblin da foice</strong> · No bosque, ele ergue a foice e salta até a marca. Saia do círculo. Se errar todos os alvos, a lâmina fica presa por 1 segundo. Ataques de arma causam +6 nesse intervalo.<br><br>"+
    "<strong>Javali de ferro</strong> · Sul do bosque<br>Sai da trilha e avança em linha reta. Esquive para o lado quando aparecer a faixa vermelha."+
    "<br><br><strong>Mariposa lunar</strong> · Norte do bosque<br>Marca o chão sob seus pés. Continue andando e use o pulso arcano."+
    "<br><br>As feras aparecem depois do sino. Cada uma deixa uma marca permanente no diário. "+huntHint(),
    [],journey);
}
function chooseClass(){
  function seal(vocation){
    return ()=>{
      if(p.vocation || !readyToSeal())return;
      p.vocation=vocation;
      p.hp=max();
      say("Fenda selada • "+vocation);
    };
  }
  dialog("Mira • O último eco",
    "As luzes do porto e do farol se alinham. As marcas das feras se encaixam no sino e a passagem para o seu mundo se abre. Você escolhe ficar para proteger Elden. Qual será seu juramento?<br><br><strong>Escolha permanente</strong>",
    [["Guardião • +35 de vida",seal("Guardião")],["Arcanista • +14 de magia",seal("Arcanista")]]);
}
const spellDamage=()=>(p.ribbon===4&&p.vow==="mira"?4:0)+(p.ridge?.chest?6:0)+sealBonus()+valePower(true)+(p.star62===2?3:0)+28+p.lv*4+(p.vocation==="Arcanista"?14:0);
const beasts=[
  {name:"Javali de ferro",x:815,y:492,life:125,bit:1},
  {name:"Mariposa lunar",x:1090,y:202,life:108,bit:2}
].map(a=>({...a,hp:a.life,home:{x:a.x,y:a.y},warn:0,cd:.45,flash:0}));
const wild=e=>p.q===4 && !(p.hunt&e.bit);
function hitBeasts(m,r){
  for(const e of beasts){
    if(!wild(e)||dist(e,p)>r+10)continue;
    e.flash=.14;
    if(!inArc(e,m))continue;
    e.hp-=connectBlade(e,m);
    if(e.hp>0)continue;
    const old=structuredClone(p);
    p.hunt|=e.bit;
    const xp=grantXP(42,5);
    p.gold+=28;
    if(!save()){
      p=old;e.hp=1;
      say("Falha ao salvar • Tente de novo");
    } else say(e.name+" • +"+xp+" XP • +28 moedas");
  }
}
function beastStep(dt){
  for(const e of beasts){
    if(!wild(e))continue;
    e.cd-=dt;e.flash-=dt;
    const boar=e.bit===1,d=dist(e,p);
    if(e.warn>0){
      e.warn-=dt;
      if(e.warn>0)continue;
      const dx=p.x-e.x,dy=p.y-e.y;
      const along=dx*e.ux+dy*e.uy;
      const hit=boar?along>=-12 && along<=104 && Math.abs(dx*e.uy-dy*e.ux)<19:dist(e.target,p)<33;
      if(boar)for(let j=0;j<30;j++){
        const x=e.x+3*e.ux,y=e.y+3*e.uy;
        if(!free(x,y)||Math.hypot(x-e.home.x,y-e.home.y)>119)break;
        e.x=x;e.y=y;
      }
      if(hit){
        p.hp-=incoming(Math.max(1,(boar?26:19)-3*p.armor));
        if(p.hp<=0){
          p.hp=max();relocate(320,355);
          say("Mira resgatou você");return;
        }
      }
      e.cd=boar?1.65:1.2;
    } else if (dist(e.home,p)<111 && d<(boar?90:116) && e.cd<=0){
      e.ux=d?(p.x-e.x)/d:1;e.uy=d?(p.y-e.y)/d:0;
      e.target={x:p.x,y:p.y};e.warn=boar?.86:1.05;
    } else {
      const target=dist(e.home,p)<110 && boar?p:e.home;
      const k=Math.min(1,dt*35/Math.max(1,dist(e,target)));
      if(dist(e,target)>20){e.x+=(target.x-e.x)*k;e.y+=(target.y-e.y)*k}
    }
  }
}
function drawBeast(e){
  const boar=e.bit===1;
  if(e.warn>0){
    g.save();g.fillStyle="#e6305066";g.strokeStyle="#ffedb0";g.lineWidth=1.7;
    g.beginPath();
    if(boar){g.translate(e.x,e.y);g.rotate(Math.atan2(e.uy,e.ux));g.rect(-12,-19,116,38)}
    else g.arc(e.target.x,e.target.y,33,0,Math.PI*2);
    g.fill();g.stroke();g.restore();
  }
  g.save();g.translate(e.x,e.y);
  ellipse(0,0,20,5,shade);
  if(boar){
    if(p.x<e.x)g.scale(-1,1);
    for(const x of [-12,-6,7,13])box(x,-10,4,11,ink);
    shape("M-18 -9L-23 -23L-14 -20L-14 -29L-5 -24L0 -32L8 -24L16 -22L19 -8Q0 0 -18 -9Z",
      e.flash>0?cream:fade(-10,-25,4,19,"#ac7255","#462d40"),ink,2);
    shape("M-17 -21L-11 -26L4 -21L-3 -10L-14 -12Z","#668298",ink);
    shape("M-12 -23L0 -20L-6 -18Z","#d0f3ea");
    ellipse(14,-12,11,10,"#703a3c");ellipse(22,-9,6,5,"#ef996e");
    ellipse(15,-16,3,2,e.warn>0?"#ff563c":goldPort);
    shape("M12 -8Q20 -2 24 -18Q25 1 12 -5Z",cream,ink);
  } else {
    g.translate(0,-26+Math.sin(t*4)*3);
    for(const d of [-1,1]){
      g.save();g.scale(d*(.79+.21*Math.cos(t*10)),1);
      shape("M1 -3Q14 -22 31 -20Q32 -5 17 0Q31 13 12 19L2 5Z",
        e.flash>0?cream:fade(0,-17,0,34,"#62f7ff","#7b51ba"),ink,1.6);
      ellipse(18,-9,6,4,"#413275",-.5);ellipse(18,-9,3,3,cream);
      shape("M5 2L17 6L12 14Z","#d9f8ff");
      shape("M1 -4Q4 -14 10 -16",null,ink,1.4);
      g.restore();
    }
    ellipse(0,0,4,11,ink);ellipse(0,-4,3,5,"#ffcd62");
  }
  g.restore();
  const y=e.y-(boar?46:61);
  tag(e.x,y,e.name,cream);
  box(e.x-21,y+4,42,4,ink);box(e.x-20,y+5,40*e.hp/e.life,2,"#ff7454");
}
