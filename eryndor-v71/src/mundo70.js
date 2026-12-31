// O nó azul distingue a boia de Dina do vidro verde dos destroços.
function ring70(x,y){
  g.save();g.translate(x,y);
  shape("M-9 -10Q0 -20 9 -10Q20 0 9 10Q0 20 -9 10Q-20 0 -9 -10Z",null,ink,2.6);
  shape("M-9 -10Q0 -20 9 -10Q20 0 9 10Q0 20 -9 10Q-20 0 -9 -10Z",null,"#ffda93",1.3);
  for(let i=0;i<4;i++){
    shape("M-9 -9A12.73 12.73 0 0 1 9 -9L4 -4A5.66 5.66 0 0 0 -4 -4Z","#ec543a",ink,1.3);
    shape("M-4 -11L-2 -5.5H2L4 -11Q0 -12.5 -4 -11Z",cream);
    shape("M-8 -8Q0 -14 8 -8",null,"#ffd990",1);
    g.rotate(Math.PI/2);
  }
  shape("M-3 10H3L6 17L0 15L-5 18Z","#249ba7",ink);
  box(-3,11,6,2,"#8ef2dc");
  g.restore();
}
function drawBuoy70(){
  g.save();
  // Espuma e conchas ficam fora da faixa de combate.
  for(let i=0;i<7;i++){
    const x=809+i*46,y=455+8*Math.sin(x/68);
    ellipse(x,y,14,1.3,"#fff5d4");
    ellipse(x+18,y+2,3,1,cream);
    g.save();g.translate(x,430+4*Math.sin(i*3));g.rotate(i*.87);
    shape("M0 4Q-12 -3 -5 -5Q0 -10 5 -5Q12 -3 0 4Z","#fff1c7","#b87355",.9);
    shape("M-4 -4L0 3L4 -4M0 -6V3",null,"#df946a",.9);
    g.restore();
  }
  if(p.tide>=2&&!p.buoy70){
    for(let i=0;i<8;i++){
      const x=805+i*24,y=363-i*7+2*Math.sin(i);
      ellipse(x,y+1,7,3,"#96463344",-.25);
      g.save();g.translate(x,y);g.rotate(-.28);
      shape("M-6 -5L7 0L-6 5L-3 0Z","#a93526","#fff7da",1.3);
      shape("M-3 -2L3 0L-3 2L-1 0Z","#ffb44c");
      g.restore();
    }
    ellipse(1006,317,19,5,"#743d4166");
    glow(1005,306,26,"#ffef8fb0");
    ring70(1005,306);
    // O sino fica do lado livre quando o viajante cobre a boia.
    const side=p.x>1005&&p.x<1055&&Math.abs(p.y-306)<54?-1:1;
    g.save();g.translate(1005+32*side,274);g.scale(side,1);
    const cord="M-19 26Q3 25 0 10";
    shape(cord,null,ink,3);
    shape(cord,null,"#ffdf83",1.5);
    shape("M0 14L-5 9A11 11 0 1 1 5 9Z",ink,"#ffeaab",1.5);
    ellipse(0,4,2,2,"#ff9c44");
    shape("M-6 3Q-4 1 -4 -2Q-4 -6 0 -6Q4 -6 4 -2Q4 1 6 3Z","#ffc249");
    shape("M-2 0L-1 -4",null,cream,1.5);
    g.restore();
  }
  g.restore();
}
function drawLumen70(){
  g.save();
  // Setas de ardósia acompanham a curva da estrada nos dois sentidos.
  for(const x of [263,344,573,658,743,828]){
    g.save();g.translate(x,354+8*Math.sin(x/74));g.scale(x>485?-1:1,1);
    ellipse(0,2,16,8,"#58364055");
    shape("M-15 -4L-9 -8H6L15 0L6 8H-9L-15 4Z","#236478","#48344b",1);
    shape("M-7 -5L6 0L-7 5L-3 0Z",cream);
    box(-13,-3,2,6,"#f78854");
    g.restore();
  }
  if(p.buoy70>=2){
    const wave=p.lightMode||stillWater64.matches?0:Math.sin(t*2);
    ellipse(555,264,24,3,"#1c385e88");
    ellipse(555,265,17,1,cream);
    ring70(555,247+wave);
  }
  g.restore();
}
