// Usa o mesmo raio no botão e na confirmação do diálogo.
function atWreck58(){
  return p.harbor && (p.tide===2 || p.tide===3) && p.lens58===0 &&
    Math.hypot(p.x-1030,p.y-395)<47;
}

// A decisão de Luz fica visível mesmo quando a missão da pérola acabou.
function drawBeacon58(){
  if(p.lens58<2)return;
  const quay=p.lens58===2,x=quay?324:965;
  const phase=t*(quay?2:4),pulse=(1+Math.sin(phase))*.5;
  g.save();
  g.translate(x,454+Math.sin(t*2)*1.4);
  const c=quay?"#ffe082":"#7cfff6";
  ellipse(0,2,19,3,"#0627418a");
  shape("M-12 -8L-8 1H8L12 -8Z","#b83e38",ink,1.4);
  box(-10,-7,20,3,cream);
  shape("M-6 -9L-4 -22H4L6 -9Z","#173744",ink);
  box(-3,-20,6,8,c);
  glow(0,-16,14+10*pulse,c+"bb");
  for(let i=0;i<6;i++)ellipse(Math.sin(i+phase)*3,6+4*i,2+(1+pulse)*(6-i),.8,c+"96");
  g.restore();
}
