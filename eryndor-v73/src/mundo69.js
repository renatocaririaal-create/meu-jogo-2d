// A oficina e a estrada compartilham o brasão de três pontas.
function crownTile69(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  shape("M-13 -5L-5 -1L0 -10L5 -1L13 -5L10 5H-10Z M-10 7H10V10H-10Z","#eac075","#654437");
  shape("M0 -3L3 1L0 4L-3 1Z","#992e49");
  g.restore();
}
function paintHall69(){
  g.save();
  g.translate(738,355);g.lineJoin="round";
  const edge="M-78 -92H78L112 -62V62L78 92H-78L-112 62V-62Z";
  shape(edge,"#342941","#39283e",5);
  shape(edge,null,"#efbc70",2);
  const field="M-74 -83H74L103 -57V57L74 83H-74L-103 57V-57Z";
  shape(field,fade(0,-83,0,166,"#33425f","#536389"),"#ae8253",2);
  g.save();g.clip(new Path2D(field));
  for(let y=-80;y<=80;y+=16){
    box(-104,y,208,1,"#18233a59");box(-104,y+1,208,1,"#bde6fb26");
    for(let x=-92+(y%32?29:0);x<104;x+=58)box(x,y,1,16,"#171a3650");
  }
  g.restore();
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    shape("M4 60Q70 53 78 -18",null,"#c79c67",1.6);
    for(let i=0;i<10;i++){
      const a=.13+i*.145;
      g.save();g.translate(6+72*Math.sin(a),-12+72*Math.cos(a));g.rotate(-a);
      shape("M0 0Q-7 1 -11 -8Q-4 -8 0 0M0 1Q-5 9 -12 9Q-9 2 0 1","#cda872");
      g.restore();
    }
    for(const y of [-63,63]){
      g.save();g.translate(86,y);
      shape("M-9 0L0 -8L9 0L0 8Z","#8b3349","#deb572",2);
      ellipse(0,0,3,3,"#f4d58a");g.restore();
    }
    g.restore();
  }
  crownTile69(0,38,1.24);
  g.translate(12,-40);
  for(const r of [42,30,21])ellipse(0,0,r,r*.58,r===30?"#ad865c":"#232b45");
  g.restore();
}
function paintApproach69(){
  g.save();
  waySign(490,373,"↑ Castelo");
  for(const [x,y] of [[531,601],[532,540],[545,479],[558,418],[562,357],[550,314]]){
    g.save();g.translate(x,y);
    shape("M-13 4L0 -5L13 4L10 7L0 1L-10 7Z","#a43c4c","#ffe2a3",1.6);g.restore();
  }
  // A barra inferior coincide com o último passo antes de trocar para Guilda.
  box(519,266,62,33,"#553242");box(521,266,58,31,"#ad3749");
  for(const x of [524,573])box(x,266,3,31,"#f6c369");
  box(524,295,52,2,"#f6c369");crownTile69(550,282,.93);
  g.restore();
}
