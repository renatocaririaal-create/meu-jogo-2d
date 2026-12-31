function tag(x, y, s, c = "white") {
  g.font = "bold 9px sans-serif";
  g.textAlign = "center";
  g.lineWidth = 2.6;
  g.strokeStyle = "#1c2930";
  g.strokeText(s, x, y);
  g.fillStyle = c;
  g.fillText(s, x, y);
}
function slime(e) {
  let b = e.boss,
    x = Math.round(e.x),
    y = Math.round(e.y),
    r = b ? 22 : 11,
    h = r + Math.sin(t * 5 + e.id) * 1.6;
  if(b) drawPulse(e);
  if(b)oval(x,y,r+3,4,shade);
  const spit=e.id===1||e.id===3;
  if(e.warn>0||e.landing>0){
    const u=e.warn>0?1-e.warn/e.duration:1;
    const mx=e.mark.x,my=e.mark.y;
    g.save();
    if(e.warn>0){
      ellipse(mx,my,e.radius,e.radius,e.id===2?"#a22ada66":"#d928414a");
      g.strokeStyle="#fff2a5";g.lineWidth=1.6;g.beginPath();
      g.arc(mx,my,e.radius,-Math.PI/2,Math.PI*(2*u-.5));g.stroke();
      if((spit||e.id===0)&&canReflect(e)){
        g.strokeStyle="#67faff";g.lineWidth=3;g.beginPath();
        g.arc(mx,my,e.radius,0,Math.PI*2);g.stroke();
      }
    }else{
      g.globalAlpha=e.landing*4;
      for(let i=0;i<10;i++){
        const r=e.radius*(1-e.landing*3);
        ellipse(mx+Math.cos(i*2.4)*r,my+Math.sin(i*2.4)*r,3,2,spit?"#ceff68":"#ffe2ac");
      }
    }
    g.restore();
  }
  if(!b&&(e.id===2||e.id===3))return fera71(e,x,y);
  if(!b){forestMantle63(e,x,y);forestFoe(e,x,y,spit);return forestAccent63(e,x,y);}
  const step=e.walking?Math.max(0,Math.sin(t*12+e.id)):0;
  const crouch= e.warn>0?Math.sin(Math.PI*e.warn/e.duration):0;
  const spring=1+.12*step-.23*crouch;
  g.save();
  g.translate(x, y-step*4-(e.jump||0));
  g.scale(r/11/spring, h/11*spring);
  shape(
    "M-11 -6Q-10 -19 0 -21Q10 -19 11 -6C12 3 -12 3 -11 -6Z",
    e.flash > 0
      ? "white"
      : fade(
          -4,
          -20,
          6,
          21,
          b ? "#f6aeff" : spit?"#efff98":"#b5fff9",
          b ? "#763ba4" : spit?"#61952a":"#138dad",
        ),
    b ? "#482558" : "#164364",
    1.1,
  );
  ellipse(-4, -15, 3, 1.5, "#ffffffbe", -0.65);
  ellipse(0, -17, 1, 0.7, "white");
  for (let d of [-1, 1]) {
    const gaze=clamp((p.x-e.x)/50,-1,1);
    ellipse(4 * d+gaze, -8, 1.25, 2.6, ink, d * 0.21);
    ellipse(4 * d+gaze, -9, 0.53, 0.68, "white");
    ellipse(6 * d, -5, 1.4, 0.8, "#fda8bd");
  }
  if (b) {
    // Máscara do guardião e fragmentos do badalo em órbita.
    const rune=e.hp<=e.life/2?"#ff876a":"#88ffff";
    shape("M-11 -14L-7 -11L0 -14L7 -11L11 -14L8 -5L0 -1L-8 -5Z","#24203f","#fbd789",.8);
    for(const d of [-1,1]){
      g.save();g.scale(d,1);
      shape("M2 -7L8 -10L6 -7L3 -6Z",rune);
      g.translate(15+2*Math.cos(t*3),-11+5*Math.sin(t*3+d));
      glow(0,0,6,rune);
      shape("M0 -5L2 0L0 5L-2 0Z",rune,"#fffacf",.5);
      g.restore();
    }
    shape("M0 -12L2 -9L0 -3L-2 -9Z","#fcc875");

    shape(
      "M-6 -18L-8 -25L-3 -22L0 -28L3 -22L8 -25L6 -18Z",
      "#ffc445",
      "#77334c",
      0.9,
    );
    shape("M0 -25L2 -22L0 -19L-2 -22Z", "#e13962", "#fff3b9", 0.5);
  }
  g.restore();
  const top=y-(e.jump||0)-68;
  tag(x,top,"Guardião dos Ecos");
  box(x-15,top+3,30,4,ink);
  box(x-14,top+4,28*e.hp/e.life,2,"#ff6860");
}

function drawFlankCue(){
  const e=enemies[2];
  if(!live(e)||!(e.warn>0))return;
  g.save();
  g.translate(e.mark.x,e.mark.y);g.scale(1,e.flank);
  g.translate(0,33+2*Math.sin(16*t));
  shape("M-8 -4L0 4L8 -4L0 -1Z","#ffccff","#341456",1.3);
  g.restore();
}
