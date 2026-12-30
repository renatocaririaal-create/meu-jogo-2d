// A bancada fica dentro do raio de conversa. A memória é a própria missão.
function irisDuty68(){
  const step=p.nest68||0;
  const story=[
    "“Tentei separar a seda e ouvi os ovos batendo na bolsa. Ainda estão lá. Procure a Bolsa de Íris na Gruta, onde você me soltou.”",
    "“Reconheço esse barulhinho! Segure a bolsa pelas alças. Leve os ovos ao Ninho de seda, ao sul daqui, um pouco a oeste.”",
    "“Você devolveu os ovos. Hoje ensinei a Lia a ouvir a teia antes de cortar um fio. Se fizer toc, toc, a gente espera.”"
  ][step];
  const u=t%12, night=p.time<6||p.time>=20;
  const offset=u<4?-11:u<6?-11+(u-4)*11:u<10?11:11-(u-10)*11;
  const away=Math.min(1,Math.max(0,(Math.hypot(p.x-421,p.y-385)-39)/32));
  const task=p.ridge.raid?"Alerta":night?"Vigília":!away?"À escuta":u<4?["Torcendo fio","Trançando alças","Fiando sobras"][step]:
    u<6||u>=10?"Em trânsito":["Marcando a gruta","Indicando o ninho","Marcando ninhos"][step];
  return {x:421+(night||p.ridge.raid?0:offset*away),task,story,walk:task==="Em trânsito",lamp:night||p.ridge.raid};
}
function drawIris68(){
  const {x,task,walk,lamp}=irisDuty68();
  hero(x,385,"#347b73","#ebbf82",walk,false);
  const wave=Math.sin(t*(p.ridge.raid?8:3));
  g.save();g.translate(x,385);
  if(lamp){
    const c=p.ridge.raid?"#ff7645":"#ffe7a3";
    g.translate(10,-16);g.rotate(.25+wave*(p.ridge.raid?.65:.09));
    shape("M0 2V-13",null,ink,2);
    glow(0,-13,15,c+"aa");
    box(-3,-17,6,8,ink);box(-2,-16,4,6,c);
  }else if(!walk&&x<421){
    shape(`M-10 -13Q0 ${wave*5-8} 11 ${-14+wave*4}`,null,"#a4ffff",1.5);
    box(9,-18+wave*4,5,8,cream);
  }else if(!walk&&x>421){
    g.translate(-9,-14);g.rotate(.1*wave);
    shape("M0 2V-14",null,ink,2);
    shape("M0 -14L-12 -10L0 -6Z",p.nest68===2?"#97ffcd":"#ffcc75",ink);
  }
  if(task==="À escuta")ellipse(9,-18+2*wave,2.5,2.5,"#ebbf82");
  g.restore();
  tag(x,341,"Íris · "+task,cream);
}
