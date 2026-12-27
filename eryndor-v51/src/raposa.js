// Faísca acompanha o grupo sem ocupar uma vaga. O vínculo vem da conclusão das raízes.
if(!["sun","moon","rest"].includes(p.foxMode))p.foxMode="sun";
if(p.grove!==3||p.foxMode==="rest"||!Number.isInteger(p.foxHits)||p.foxHits<0||p.foxHits>3)p.foxHits=0;
p.foxWard=!!(p.grove===3&&p.foxMode==="moon"&&p.foxWard===true);
const spiritFox={x:p.x-26,y:p.y+8,scene:null,face:1,running:false,flash:-2,block:-2};
function foxActive(){return p.grove===3&&p.foxMode!=="rest"}
function foxCharge(){
  if(!foxActive()||++p.foxHits<4)return 0;
  p.foxHits=0;
  spiritFox.flash=t;
  if(p.foxMode==="sun")return resinWon()?12:8;
  p.foxWard=true;
  return 0;
}
function foxAbsorb(n){
  if(n<=0||!foxActive()||!p.foxWard)return n;
  p.foxWard=false;
  spiritFox.block=t;
  return Math.max(0,n-(resinWon()?16:12));
}
function followFox(dt){
  if(!foxActive())return;
  const f=spiritFox;
  const scene=battleScene();
  if(scene!==f.scene||dist(f,p)>115){
    f.x=p.x-26;f.y=p.y+8;f.scene=scene;
  }
  const targetX=p.x+(direction[0]>.2?-27:direction[0]<-.2?27:-24);
  // Abra espaço ao lado da curandeira quando ambas seguem a mesma trilha.
  const crowd=p.party&&Math.abs(ally.x-targetX)<22&&Math.abs(ally.y-p.y)<16;
  const targetY=p.y+(crowd?25:direction[1]>.4?-3:9);
  const d=Math.hypot(targetX-f.x,targetY-f.y);
  f.running=d>6;
  const k=1-Math.exp(-dt*7);
  f.x+=(targetX-f.x)*k;f.y+=(targetY-f.y)*k;
  if(Math.abs(p.x-f.x)>2)f.face=Math.sign(p.x-f.x);
}
function foxArt(moon,run,face){
  const light=moon?"#b5ffff":"#fff0af", coat=moon?"#58d4df":"#ff9b36";
  const dark=moon?"#274c81":"#9e353b";
  const step=run?Math.sin(t*16):0;
  g.save();g.scale(face,1);
  ellipse(-2,1,11,2.4,"#102a455c");
  g.translate(0,-Math.abs(step)*2-Math.sin(t*3)*.45);
  g.save();g.translate(-7,-6);g.rotate(.22*Math.sin(t*(run?10:4)));
  shape("M1 2Q-11 4 -15 -12Q-9 -8 -5 -9Q2 -9 1 2Z",fade(-8,-9,3,12,coat,dark),ink,.8);
  shape("M-15 -12Q-13 -5 -9 -3L-10 -7L-6 -6L-5 -9Q-10 -8 -15 -12Z",light);
  g.restore();
  for(const side of [-1,1]){
    g.save();g.translate(side*5,-5);g.rotate(side*step*.8);
    shape("M-2 -1L-1 5L2 5L2 -1Z",dark,ink,.7);g.restore();
  }
  ellipse(-2,-6,9,5.4,ink);ellipse(-2,-6,8.1,4.6,coat);
  g.translate(6,-10);
  shape("M-6 -2L-8 -11L-1 -6L3 -6L8 -11L7 -2L9 1L2 6L-5 4L-8 1Z",fade(-5,-8,1,11,light,coat),ink,1);
  shape("M-6 -8L-3 -5L-5 -3ZM5 -5L7 -8L6 -3Z",dark);
  shape("M-7 0L0 2L3 1L8 0L3 5L-2 5Z",light);
  for(const x of [-2,5])ellipse(x,-.5,1,1.65,ink);
  ellipse(2,2,1.2,.8,ink);
  shape("M1 -6L2 -4L1 -2L0 -4Z",dark);
  if(resinWon())shape("M3 -7L6 -4L3 0L0 -4Z","#ffcf54","#753714",.7);
  g.restore();
}
function drawFox(){
  const f=spiritFox,moon=p.foxMode==="moon",color=moon?"#89faff":"#ffd462";
  const burst=t-f.flash,block=t-f.block;
  if(p.foxWard||block<.36){
    g.save();g.globalAlpha=p.foxWard?.8:1-block/.36;
    g.beginPath();g.arc(0,-16,p.foxWard?22:22+block*40,0,Math.PI*2);
    g.lineWidth=1.5;g.strokeStyle="#9cffff";g.stroke();
    shape("M-3 -38L0 -43L3 -38L0 -33Z",color,ink,.65);g.restore();
  }
  g.save();g.translate(f.x-p.x,f.y-p.y);
  glow(-3,-7,20,color+"60");
  foxArt(moon,f.running,f.face);
  for(let i=0;i<3;i++)ellipse((i-1)*5,-25,1.8,1.8,i<p.foxHits?color:"#253047bb");
  if(burst<.55){
    g.globalAlpha=1-burst/.55;
    tag(0,-28-burst*19,moon?"Escudo":(resinWon()?"+12":"+8"),color);
  }
  g.restore();
}
function foxMenu(){
  if(p.grove!==3)return dialog("Raposa espiritual","Duas raízes guardam a mesma alma. Desperte as duas para libertar Faísca.<br><br>"+rootHint(),[["Mapa de Elden",localAtlas]],bag);
  const choose=mode=>()=>{
    if(p.grove!==3||mode===p.foxMode)return;
    p.foxMode=mode;p.foxHits=0;p.foxWard=false;
    return ()=>{spiritFox.scene=null;spiritFox.flash=spiritFox.block=-2;say(mode==="rest"?"Faísca voltou à Raiz do Sol":"Faísca acompanha você")};
  };
  const labels={sun:"Chama solar",moon:"Véu lunar",rest:"Descansar"};
  dialog("Faísca",'<canvas id="foxPortrait" width="200" height="156" aria-label="Raposa espiritual"></canvas><strong>'+
    (p.foxMode==="rest"?"Na Raiz do Sol":labels[p.foxMode]+" · "+p.foxHits+"/4"+(p.foxWard?" · Escudo ativo":""))+
    "</strong><br>A cada quatro ataques que acertam, Faísca usa a habilidade escolhida. Um golpe em área conta uma vez.<br><br><strong>Chama solar</strong> · +"+(resinWon()?12:8)+" de dano no quarto ataque.<br><strong>Véu lunar</strong> · bloqueia até "+(resinWon()?16:12)+" de dano do próximo impacto. Não acumula.<br><br>"+(resinWon()?"Pinha de âmbar ativa. ":"Siga as pegadas ao sul do santuário dos Pinheiros. ")+"Trocar de modo zera a carga e o escudo.",
    Object.keys(labels).filter(m=>m!==p.foxMode).map(m=>[labels[m],choose(m)]),bag);
  const canvas=$("foxPortrait"),prev=g;
  try{
    g=canvas.getContext("2d");g.translate(120,119);g.scale(4.85,4.85);
    glow(-3,-8,21,p.foxMode==="moon"?"#48c1ca99":"#ffd46288");
    foxArt(p.foxMode==="moon",false,1);
  }finally{g=prev}
}
