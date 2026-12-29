// A notícia também aparece no marco da estrada, longe dos atores da Serra.
function villageNews61(){
  if(p.bell61===0)return "Lia deixou um recado. “Na ponte, desvie do martelo do orc ou vença a luta.”";
  if(p.bell61===1)return "Bilhete de Ivo. “A carroça espera na névoa. Toque o sino junto à ponte.”";
  if(p.bell61===2)return "Lia ouviu o sino. Dois cestos esperam por você na Aldeia da Névoa.";
  if(p.cargo61==="ore")return "Ivo anotou seus dois minérios. Lia fez sopa com os peixes que ficaram.";
  if(p.cargo61==="fish")return "Lia separou seus dois peixes. Ivo usou o minério que ficou pra fazer um eixo novo pra carroça.";
  return "Lia e Ivo já dividiram a carga.";
}

// O turno pertence ao ator temporário. Nenhuma produção entra no inventário.
const jobs61=[
  [[437,318,3],[437,346,1.2],[468,290]],
  [[819,274,4],[677,274,1.2],[620,267]]
];
function workerStep61(h,dt,raid){
  if(h.asleep){
    h.walking=false;h.job61=0;h.elapsed61=0;
    return;
  }
  if(raid)h.job61=2;
  else if(!h.job61||h.job61===2)h.job61=0;
  const [x,y,duration]=jobs61[h.i][h.job61];
  const dx=x-h.x,dy=y-h.y,d=Math.hypot(dx,dy),speed=raid?93:49;
  h.walking=d>dt*speed;
  if(h.walking){
    h.x+=dx*dt*speed/d;h.y+=dy*dt*speed/d;
    h.elapsed61=0;
    return;
  }
  h.x=x;h.y=y;
  h.elapsed61=raid?0:(h.elapsed61||0)+dt-d/speed;
  if(!raid&&h.elapsed61>=duration){
    h.job61=1-h.job61;h.elapsed61=0;h.walking=true;
  }
}

function workerGesture61(h){
  if(h.asleep)return;
  const u=h.elapsed61||0,lia=h.i===1;
  g.save();
  if(!lia){
    // Bigorna fixa, inclusive quando Ivo vai buscar outra barra.
    g.save();g.translate(461,318);
    ellipse(0,0,15,4,"#15203565");
    shape("M-12 -10H15L6 -6L4 -3L9 0H-9L-5 -4Z","#455062",ink);
    box(-11,-10,23,2,"#b2c6be");
    g.restore();
  }
  g.translate(h.x,h.y);
  if(h.job61===2){
    // Mãos vazias na fuga. No abrigo, os dois protegem a cabeça.
    if(!h.walking)for(const side of [-1,1]){
      ellipse(side*9,-17,3,6,"#a56742",side*.25);
      ellipse(side*11,-23,3,3,"#ffc290");
    }
  }else if(h.walking||h.job61===1){
    const lift=h.walking?0:5*Math.sin(Math.PI*u/1.2);
    g.translate(8,-8-lift);
    if(lia){
      shape("M-5 0Q2 -15 9 0",null,"#58382f",2);
      shape("M-6 -2H10L8 6H-4Z","#b6703e",ink);
      box(-5,0,14,2,"#f6cd71");
      if(h.job61===1)ellipse(2,-3,6,2,"#abe5ef",-.3);
    }else{
      shape("M-5 -2L8 -6L12 -2L-2 2Z","#91a7b0",ink);
    }
    ellipse(0,-3,2.7,2.7,"#ffc290");
  }else if(lia){
    // O último segundo traz a linha de volta da água.
    const pull=clamp(u-3,0,1),reach=Math.min(1,u*2)*(1-pull);
    const x=15+23*reach,y=-35+12*reach;
    const bx=17+41*reach,by=-21+26*reach+Math.sin(u*8);
    shape(`M7 -12Q16 -33 ${x} ${y}`,null,ink,3);
    shape(`M7 -12Q16 -33 ${x} ${y}`,null,"#f2bd6e",1.5);
    shape(`M${x} ${y}Q${bx} ${y+4} ${bx} ${by}`,null,"#f3ffff",1);
    if(reach===1)ellipse(bx,by+1,6+Math.sin(u*8),1.8,"#deffff88");
    ellipse(bx,by,2.4,2.4,"#ff7044");
    if(pull>0)ellipse(bx,by+5,2.5,5,"#a7ebf8",pull);
    ellipse(8,-13,3,3,"#ffc290");
  }else{
    const phase=u%1,hit=phase-.7;
    const lift=phase<.5?phase*2:clamp(-hit*5,0,1);
    box(17,-12,14,2,"#ffb141");
    if(hit>=0&&hit<.22)for(let j=-2;j<=2;j++)
      ellipse(24+hit*j*29,-12-hit*(84-8*j*j)+hit*hit*163,1,1.4,"#ffeb82");
    g.translate(8,-16);g.rotate(1.57-1.34*lift);
    box(-1,-17,3,20,"#7b4235");
    shape("M-5 -20H5V-13H-5Z","#93acba",ink);
    box(-4,-19,8,2,"#e4edf2");
    ellipse(0,0,3,3,"#ffc290");
  }
  g.restore();
}
