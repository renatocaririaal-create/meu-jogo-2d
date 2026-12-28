// Camada estreita de trilhos sobre o antigo leito de cascalho.
function hammerGround() {
  if (p.caveQuest !== 3) return;
  if (!hammerGround.layer) {
    const layer = document.createElement("canvas");
    layer.width = 1120;
    layer.height = 200;
    const c = layer.getContext("2d");
    c.scale(2,2);
    c.translate(-120,-220);
    const bed = x => 274 + 18*Math.cos((x-145)/111);
    const bar = (x,y,w,h,color) => {
      c.fillStyle = color;
      c.fillRect(x,y,w,h);
    };
    for(let x=148; x<670; x+=24) {
      if (x===292 || x===484) continue;
      c.save();
      c.translate(x,bed(x));
      c.rotate(-0.16*Math.sin((x-145)/111)+0.045*Math.sin(x));
      bar(-4,-16,9,35,"#151329aa");
      bar(-4,-17,8,34,"#664647");
      bar(-3,-16,2,31,"#93705a");
      bar(1,-13,1,20,"#453238");
      c.restore();
    }
    for(const d of [-10,10]) {
      for(const [a,b] of [[135,278],[d<0?298:284,471],[494,669]]) {
        c.beginPath();
        for(let x=a;x<=b;x+=3) c.lineTo(x,bed(x)+d);
        for(const [width,color] of [[5,"#211f32"],[3,"#795545"],[1,"#d09b70"]]) {
          c.lineWidth=width;
          c.strokeStyle=color;
          c.stroke();
        }
      }
    }
    for(let x=148; x<670; x+=24) {
      if(x===292 || x===484) continue;
      for(const d of [-10,10]) bar(x-1,bed(x)+d-1,2,2,"#f6c782");
    }
    // Dentes de bronze arrancados nas quebras.
    for(const x of [282,294,476,488,633,653,662]) {
      c.save();
      c.translate(x,bed(x)+Math.sin(x)*21);
      c.rotate(x);
      bar(-4,-2,9,6,"#261e2b");
      bar(-4,-3,8,5,"#ac613b");
      bar(-4,-3,7,2,"#f9ca73");
      c.restore();
    }
    hammerGround.layer=layer;
  }
  g.drawImage(hammerGround.layer,120,220,560,100);
  if (!p.hammer) {
    glow(288,280,17,"#ff9a384d");
    glow(483,256,21,"#ff9a3855");
    glow(658,276,25,"#ff9a3866");
  }
}

function hammerGate() {
  if (p.caveQuest !== 3) return;
  g.save();
  g.translate(1177,305);
  const tint = p.hammer === 2 ? "#84e7ca" : p.hammer ? "#ffedb5" : "#ffb353";
  shape("M0 0H-21V6",null,"#312636",4);
  g.translate(-21,5);
  g.rotate(0.055*Math.sin(2*t));
  shape("M0 0L12 9V24L0 31L-12 24V9Z","#25253a",tint,1.5);
  if (p.hammer===2) shape("M-7 16L-2 21L7 11",null,tint,3);
  else {
    g.translate(0,16);
    g.rotate(0.6);
    shape("M-2 -3H2V9H-2Z","#cd8240");
    shape("M-8 -8H7V-2H-8Z",tint,"#945336");
    shape("M-7 -7H6",null,"#fff2c8",1);
  }
  g.restore();
}
