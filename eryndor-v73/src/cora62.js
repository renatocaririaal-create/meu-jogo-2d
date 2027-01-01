// A mesma escolha define a carta lida no castelo e o lugar onde ela aparece.
function recipientCora62(){
  return p.bruma.oath===1?"Sol":p.bruma.oath===2?"Cedro":"";
}
function coraNews62(){
  const town=recipientCora62();
  let note="Falta uma página no meu atlas. A do céu de Bruma.";
  if(p.star62===2&&town)note=typeof noticia73==="function"?noticia73(town):"Em "+town+", as crianças já acharam as quatro estrelas do mapa!";
  else if(p.star62===1)note=town?"Com essa lente, posso traçar o céu de "+town+".":"A lente está aqui. Falta o juramento na guilda.";
  else if(p.bruma.wins===7)note="Vésper caiu. Posso abrir o atlas de novo.";
  if(typeof coraGuard69==="function")note+=" "+coraGuard69();
  return "Cora — “"+note+"”";
}
function coraPose62(s){
  const u=s%10,progress=u<2?0:u<4?(u-2)/2:u<8?1:(10-u)/2;
  return {desk:u>=4&&u<8,x:298+62*progress,y:254+51*progress,walk:progress>0&&progress<1,
    lift:u<2?Math.sin(Math.PI*u/2):0,pen:u>=4&&u<8?Math.sin((u-4)*Math.PI*2):0};
}
function coraTime62(){
  return matchMedia("(prefers-reduced-motion: reduce)").matches?5:t;
}
const estrelasCora62=[[-12,4],[-6,-4],[4,2],[12,-5]];
function chartCora62(clock){
  box(-17,-10,34,20,ink);
  box(-16,-9,32,18,"#23375a");
  shape("M-12 4L-6 -4L4 2L12 -5",null,"#96eafa",1.2);
  for(const [x,y] of estrelasCora62){
    glow(x,y,5,"#67eaff80");
    ellipse(x,y,1.8+.4*Math.sin(clock*3+x),1.8,"#fff2a3");
  }
}
function drawCora62(){
  const clock=coraTime62(),a=coraPose62(clock);
  g.save();
  hero(a.x,a.y,"#77467a","#d6b19c",a.walk,false);
  tag(a.x,a.y-43,"Cora",cream);
  g.translate(a.x,a.y);
  const greeting=typeof greetCora69==="function"&&greetCora69(a,clock);
  if(!a.desk){
    g.translate(-10-5*a.lift,-11-20*a.lift);
    box(-6,-8,13,16,ink);box(-5,-7,11,14,"#307980");
    box(-3,-6,1,13,cream);box(0,-3,5,2,"#ffcb67");
    ellipse(5,4,3,3,"#ffc290");
  }
  g.restore();
  g.save();g.translate(360,300);
  ellipse(0,17,32,5,"#221e3655");
  for(const x of [-25,20])box(x,5,5,12,wood);
  box(-29,-11,58,21,ink);box(-27,-9,54,17,"#ab623b");
  box(-27,4,54,2,"#ebae63");
  if(p.star62===2)chartCora62(clock);
  else{
    box(-15,-8,30,13,cream);
    for(const x of [-12,3])for(let y=-6;y<=2;y+=3)box(x,y,9,1,"#8b5d51");
    if(p.star62===1)ellipse(-20,-3,5,5,"#87fcff");
  }
  if(a.desk&&!greeting){
    if(p.sinal73&&p.star62===2){
      // A pena desacelera sobre cada estrela, no meio de cada segundo.
      const u=Math.max(0,Math.min(3,clock%10-4.5)),i=Math.min(2,Math.floor(u));
      const v=u-i,k=v*v*(3-2*v);
      const [x,y]=estrelasCora62[i],[nx,ny]=estrelasCora62[i+1];
      g.translate(x+(nx-x)*k,y+(ny-y)*k);
    }else g.translate(7+4*a.pen,0);
    shape("M0 0Q3 -18 15 -20Q14 -8 0 0Z",cream,ink,1);
    shape("M0 0L10 -15",null,"#986334",1);
    ellipse(3,-6,3,3,"#ffc290");
  }
  g.restore();
}
function drawVillage62(){
  const town=recipientCora62();
  if(p.star62!==2||!town)return;
  const clock=coraTime62();
  if(p.sinal73===2)janelas73(clock);
  g.save();g.translate(town==="Sol"?916:184,373);
  box(-2,-24,5,25,wood);
  for(const side of [-1,1]){
    hero(side*30,0,side<0?"#ab5541":"#296777","#573448",false,false);
    const h=-17+6*Math.sin(clock*2+side);
    shape(`M${side*23} -12L${side*19} ${h}`,null,ink,5);
    ellipse(side*19,h,2.5,2.5,"#ffc290");
  }
  g.translate(0,-25);
  chartCora62(clock);
  g.restore();
}
