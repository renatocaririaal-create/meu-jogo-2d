// Leito de terra e folhagem ficam em uma camada pequena. As hastes acompanham o vento.
function flowerBeds(){
  if(Math.abs(p.x-355)>vw/2+110)return;
  if(!flowerBeds.layer){
    const patch=document.createElement("canvas");
    patch.width=440;patch.height=112;
    const prior=g;
    try{
      g=patch.getContext("2d");
      g.scale(2,2);g.translate(-245,-354);
      shape("M259 385Q265 377 300 376Q331 379 352 374T413 375Q451 369 452 381Q439 392 415 387Q397 388 364 392Q345 386 297 393Q260 396 259 385Z","#6a7f3e88");
      shape("M265 391Q321 388 351 383T443 384Q393 386 352 389T265 391Z","#c7995ba6");
      for(let i=0;i<48;i++){
        const x=261+i*4,y=391-7*(x-261)/192;
        ellipse(x,y+Math.sin(i*4)*4,1.6+i%3,.85,i%3?"#fadd934d":"#77502c5c",Math.cos(i)*.5);
      }
      for(let i=0;i<3;i++){
        g.save();
        g.translate(290+i*65,382);
        g.rotate(.08*Math.sin(i*4+1));
        ellipse(3,3,27,9,"#25382656");
        ellipse(0,0,25,9,"#654030");
        ellipse(0,-1,24,8,"#9e6138");
        for(let j=0;j<18;j++){
          const a=j*2.4+i;
          ellipse(21*Math.sin(a),5*Math.cos(a),1+j%3,.9,j%2?"#e2af75":"#714733",a*.05);
        }
        for(let j=-2;j<=2;j++){
          const x=j*8,y=(i+j)%3;
          ellipse(x,y,8,4,"#1e5940");
          for(const s of [-1,1]){
            const rise=3+Math.sin(j*3+i+s)*2;
            ellipse(x+s*3,y-rise,6,2.7,s<0?"#467f47":"#75a937",-.76*s);
            ellipse(x+s*3,y-rise-.6,4,.65,"#b6d568",-.76*s);
          }
          if(j&&j!==i-1){
            ellipse(x,y-7,2.6,3.3,["#ff9078","#fff8cb","#b396ed"][i],j*.23);
            ellipse(x-.6,y-8.4,1.1,.8,"#fff5cd");
          }
        }
        g.restore();
      }
    }finally{g=prior}
    flowerBeds.layer=patch;
  }
  g.drawImage(flowerBeds.layer,245,354,220,56);
  for(let i=0;i<3;i++){
    g.save();
    g.translate(290+i*65,382);
    g.rotate(.085*Math.sin(t*2+i));
    shape("M0 1Q-2 -8 0 -16",null,"#244f38",2.5);
    shape("M0 -4Q-10 -4 -10 -12Q-2 -12 0 -4Z","#77bd4b","#28543b");
    g.translate(0,-17);
    if(i===0){
      shape("M-8 -6L-3 -3L0 -8L4 -3L8 -6Q8 7 0 7Q-8 6 -8 -6Z","#eb5255","#70322b",1.2);
      shape("M-6 -2Q-1 -1 2 5Q-5 6 -6 -2Z","#ff9571");
    }else if(i===1){
      for(let j=0;j<8;j++){
        g.rotate(Math.PI/4);
        ellipse(0,-5,3.3,5,"#977039");
        ellipse(0,-5,2.8,4.5,"#fff8d4");
      }
      ellipse(0,0,4.7,4.7,"#c3731a");
      ellipse(-.6,-.8,3.5,3.5,"#ffcf36");
    }else{
      shape("M-8 5Q-6 3 -5 -3Q0 -11 5 -3Q6 3 8 5L3 4L0 7L-4 4Z","#9055cf","#402865",1.2);
      shape("M-5 2Q-4 -5 0 -5L-1 1Z","#dcc2ff");
      ellipse(0,5,1.2,2.5,"#ffdf78");
    }
    g.restore();
  }
  beeFlight(355,365);
}
