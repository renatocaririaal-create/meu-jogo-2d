// Os invasores e os goblins das outras regiões mantêm seus padrões.
function hookGoblin(w){return w.zone===0&&w.kind===0&&!w.invader}

function drawHookGoblin(w){
  const edge="#201e35",moss="#739438",lime="#c0e468",cloth="#b64032";
  const face=(w.launch?w.launch.x<=w.mark.x:(w.faceX??p.x)>=w.x)?1:-1,stuck=w.snag>0;
  const wind=w.warn>0?clamp((.68-w.warn)/.42,0,1):0;
  const rush=w.warn>0?clamp(1-w.warn/.26,0,1):0;
  const stride=w.walking?Math.sin(t*15+w.id):0;
  const recoil=clamp(w.flash/.14,0,1),lift=11*Math.sin(Math.PI*rush);
  const down=stuck?1:(w.cutTime||0)/.28;
  const sway=Math.sin(t*4+w.id);
  g.save();g.translate(w.x,w.y);g.scale(face,1);
  ellipse(0,0,16-lift*.45,5,"#12223161");
  ellipse(0,0,10-lift*.35,3,"#12223160");
  if(w.cutTime>0){
    const u=1-w.cutTime/.28;
    g.save();g.globalAlpha*=1-u;
    for(let j=0;j<8;j++){
      const a=j*2.4;
      ellipse(12+Math.cos(a)*u*19,Math.sin(a)*8*u-9*Math.sin(u*Math.PI),3,1.4,j%2?"#e5ae61":"#fff1ad",a);
    }
    g.restore();
  }
  g.translate(-recoil*4,-lift-Math.abs(stride)*1.7);
  for(const side of [-1,1]){
    g.save();g.translate(side*5,-9);
    g.rotate(side*(.23+stride*.55+lift*.05));
    shape("M-4 -3L3 -3L3 4L7 6L7 9H-4Z","#56353a",edge,1.4);
    box(-3,3,6,2,"#d99753");g.restore();
  }
  g.translate(0,wind*3+down*4+sway*.6);
  g.rotate(-.18*wind+.19*down-.26*recoil);
  // Ponta do lenço, colete e fivela.
  shape("M-6 -19Q-14 "+(-18+3*sway)+" -24 -21L-20 -16L-25 -13Q-14 -10 -4 -15Z",cloth,edge,1.2);
  shape("M-7 -21L7 -19L11 -7L6 -4L-1 -6L-10 -4Z","#70412e",edge,1.4);
  shape("M-8 -14L8 -11L9 -8L-8 -11Z","#efac58",edge,1);
  ellipse(2,-10,2,2,"#ffdc7b");
  ellipse(-9,-12,4,4,edge);ellipse(-9,-12,3,3,moss);
  g.save();g.translate(0,-26);
  for(const side of [-1,1]){
    g.save();g.scale(side,1);g.rotate(.08*sway+.2*wind);
    shape("M6 -4L20 -10L15 0L7 4Z",lime,edge,1.4);
    shape("M10 -2L17 -7L13 0Z","#bc7048");g.restore();
  }
  shape("M-12 -3Q-10 -14 2 -12Q14 -10 12 2L8 9L-4 9Q-13 6 -12 -3Z",recoil>.65?"#fff":moss,edge,1.4);
  shape("M-12 -5Q-6 -16 9 -11L13 -6L2 -8L-11 -2Z",cloth,edge,1);
  shape("M-8 -2L0 0L10 -5L8 2L0 3L-6 2Z",edge);
  for(const x of [-3,6])ellipse(x,0,1.5,stuck?.45:2,wind?"#ff7743":"#ffeb87");
  shape("M-3 5Q3 8 9 4L6 8H0Z",edge);
  shape("M-3 7L-4 3L0 7M6 7L9 3L8 7","#fff2cf");
  g.restore();
  // O punho é o pivô da foice, do preparo até a recuperação.
  const angle=.42-1.35*wind+2.95*rush+1.47*down;
  g.save();g.translate(10,-13);
  if(rush>.38||w.cutTime>.14){
    g.strokeStyle="#fff2aaad";g.lineWidth=3;
    g.beginPath();g.arc(0,0,18,-1.9,angle-1.4);g.stroke();
  }
  g.rotate(angle);box(-2,-16,4,22,edge);box(-1,-16,2,21,"#d6964b");
  shape("M-3 -14L-2 -19Q12 -20 14 -7Q8 -15 -3 -14Z","#94c6d3",edge,1.2);
  shape("M0 -17Q9 -18 13 -9Q8 -16 0 -15Z","#f6fcff");
  ellipse(0,0,4,4,edge);ellipse(0,0,3,3,lime);g.restore();
  g.restore();
  let top=w.y-52-lift;
  if(Math.abs(w.x-p.x)<52&&top>p.y-47&&top<p.y+7)top=w.y+13;
  tag(w.x,top,stuck?"Foice presa +6":"Goblin da foice",stuck?"#ffda73":"white");
  box(w.x-15,top+3,30,4,edge);box(w.x-14,top+4,28*w.hp/w.life,2,"#ff745b");
}
