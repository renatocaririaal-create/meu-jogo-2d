// Fundo pintado uma vez. Uma semente separada preserva árvores e colisões.
const dewBeds=[
  {x:865,y:442,name:"Lírio solar",color:"#ffc64b",slot:0},
  {x:1035,y:247,name:"Lírio lunar",color:"#92efff",slot:1}
];
const reedBands=[];
{
  const before=seed;seed=51822;
  for(let i=0;i<135;i++){
    const x=697+R(546),y=155+R(420),north=y<path(x);
    const r=Math.min(32+R(52),Math.abs(y-path(x))+9,x-676);
    if(r<21)continue;
    const shade=g.createRadialGradient(x,y,0,x,y,r);
    shade.addColorStop(0,rand()<.32?"#ffdc7640":north?"#0b526a45":"#195c4342");
    shade.addColorStop(1,"#27563700");
    ellipse(x,y,r,r,shade);
  }
  for(let i=0;i<580;i++){
    const x=699+R(535),y=161+R(396),gap=y-path(x);
    if(Math.abs(gap)<27||Math.abs(x-(gap>0?815:1090))<22)continue;
    const h=2+rand()*5;
    const sun=gap>0,shadow=sun?"#194e36":"#16455a",tip=sun?"#b2cf5b":"#93bf83";
    ellipse(x,y,9,2,"#193c3533");
    for(let j=0;j<9;j++){
      const u=x+rand()*15-8,v=y+rand()*4-2,w=rand()*5-2,l=h*(.45+rand()*.64);
      g.beginPath();g.moveTo(u-1,v);g.quadraticCurveTo(u-1,v-l*.6,u+w,v-l);
      g.lineTo(u+1,v);g.fillStyle=j<4?shadow+"9c":tip+"87";g.fill();
    }
    if(i%2)reedBands.push({x,y,h,tip});
  }
  // Desvios estreitos de folhas e musgo em direção às duas fontes.
  for(const bed of dewBeds){
    const north=bed.slot===1;
    const startX=north?1090:815,startY=north?290:394;
    for(let i=0;i<=58;i++){
      const u=i/58,x=startX+(bed.x-startX)*u+6*Math.sin(u*6),y=startY+(bed.y-startY)*u;
      ellipse(x,y,7+rand()*4,5,"#c8b16826",-.25);
      if(i%3===0){
        const side=i%2?-1:1;
        flower(x+side*(7+rand()*4),y,bed.color);
        stone(x+rand()*5-3,y,2+rand()*3,1.6,.3);
      }
    }
    for(let j=0;j<50;j++){
      const a=rand()*6.28,r=13+rand()*19;
      ellipse(bed.x+Math.cos(a)*r,bed.y+Math.sin(a)*r*.7,3+rand()*4,2,north?"#28676688":"#63843a88",a);
    }
  }
  seed=before;
}
