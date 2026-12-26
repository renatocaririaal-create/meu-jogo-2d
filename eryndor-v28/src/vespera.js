// Apenas os marcos completos persistem. Cada arco mede um segundo imóvel.
if(p.ribbon!==4||!Number.isInteger(p.eve)||p.eve<0||p.eve>6)p.eve=0;
let eveHold=0;
const eveMarks=[625,565,505,445,445].map((x,i)=>({
  x,y:345,label:i===0?"Sombra de Nilo":i===4?"A véspera":"Memória "+i+"/3"
}));
function evePoint(){
  return p.ribbon===4&&p.eve<5?eveMarks[p.eve]:null;
}
function eveHint(){
  if(!p.eve)return "Volte ao centro da ponte e toque a sombra de Nilo.";
  if(p.eve<4)return "Siga a sombra para oeste. Fique imóvel um segundo em cada círculo. Use o mapa da Fita 999.";
  return ["Escute Nilo na última marca.","Passo de Nilo • esquiva recarrega em 2 s.","Vigília de Nilo • contra-ataque disponível por 2,5 s."][p.eve-4];
}
function eveAction(){
  const r=evePoint();
  if(!r||room||p.inCave||p.coast||p.harbor||p.vale.zone||dist(p,r)>29)return "";
  return p.eve===0?"Tocar a sombra":p.eve===4?"Escutar Nilo":"";
}
function eveTalk(){
  if(!eveAction())return;
  if(!p.eve)return dialog("A sombra da véspera",
    (p.vow==="luna"?"Luna encosta o laço na água. “Ele ainda anda de costas quando tem medo.”":"Mira escreveu uma data no laço. A tinta corre para trás até virar uma pegada.")+
    "<br><br>A sombra de Nilo vai para a vila, mas os pés apontam para o bosque. “Quando eu parar, pare também. Se você correr, amanhã me alcança.”<br><br>Siga para a esquerda. Pare um segundo em cada círculo.",
    [["Seguir Nilo",()=>{if(!p.eve&&eveAction())p.eve=1}]]);
  const finish=n=>()=>{if(p.eve!==4||!eveAction())return;p.eve=n;return ()=>say(eveHint())};
  dialog("O primeiro toque",
    "Nilo abre a mão. Há uma pequena língua de bronze onde deveria estar a linha da vida. “A Igreja diz que toquei o sino 999 vezes. Só toquei uma. Alguém continua voltando o dia.”<br><br>"+
    (p.vow==="luna"?"“Luna, amanhã você vai me pedir pra ficar. Não peça.”":"“Mira, procure o meu nome na lista de quem ainda vai nascer.”")+
    "<br><br>A sombra oferece uma lembrança permanente. Escolha uma.",
    [["Passo · esquiva a cada 2 s",finish(5)],["Vigília · contra-ataque por 2,5 s",finish(6)]]);
}
function stepEve(dt){
  const r=evePoint();
  if(!r||p.eve<1||p.eve>3||walk||dashTime>0||dist(p,r)>24){eveHold=0;return}
  eveHold+=dt;
  if(eveHold<1)return;
  eveHold=0;
  p.eve++;
  if(!save()){p.eve--;say("Não foi possível salvar a memória.");return}
  say(["“O sino estava mudo.”","“Eu emprestei minha voz.”","“Agora ele fala como eu.”"][p.eve-2]);
}
function drawEve(){
  const r=evePoint();
  if(!r)return;
  const c=p.eve===4?"#ffda80":"#91ffff";
  g.save();g.translate(r.x,r.y);
  glow(0,-10,36,c+"55");
  ellipse(0,0,24,10,"#09233999");
  g.lineWidth=2;g.strokeStyle=c;g.beginPath();g.ellipse(0,0,24,10,0,0,Math.PI*2);g.stroke();
  if(eveHold){
    g.strokeStyle="#ffce4a";g.lineWidth=4;g.beginPath();
    g.ellipse(0,0,24,10,0,-Math.PI/2,Math.PI*(2*eveHold-.5));g.stroke();
  }
  g.translate(0,-6+Math.sin(t*3)*2);
  g.globalAlpha=.78;
  shape("M-12 0Q-7 -6 -8 -18Q-9 -31 0 -32Q10 -31 8 -18L11 0L4 -4L0 1L-5 -3Z","#203350",c,1.4);
  ellipse(-2,-22,1.4,2,c);ellipse(-6,-22,1,2,c);
  shape("M-7 -15Q5 -12 18 -19L16 -15L22 -14Q4 -8 -7 -12Z","#ff5374");
  g.restore();
  tag(r.x,r.y-54,p.eve>0&&p.eve<4?"Pare aqui · "+p.eve+"/3":r.label,c);
}
