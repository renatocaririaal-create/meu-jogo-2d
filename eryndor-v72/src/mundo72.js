// Pintura estática do Vale. O chão acompanha a curva sem consumir a semente.
function asterLandmarks72(){
  g.save();
  g.lineJoin="round";
  // Passos de pedra das soleiras até a estrada.
  for(const x of [98,221,598,721,1098,1221,1598,1721,2508,2620,3080]){
    const n=Math.ceil((asterCenter(x)-307)/7);
    for(let i=0;i<n;i++){
      const y=289+i*7,u=x+Math.sin(i*.9)*3;
      ellipse(u,y+1,11,3.6,"#59493399");
      ellipse(u,y,10,3,i%2?"#c6a77b":"#eac88b");
      ellipse(u-3,y-1,5,.7,"#fff2bb");
    }
  }
  // A feira se abre em leques de pedra, com arcos de bandeirolas sobre os becos.
  for(const side of [-1,1]){
    g.save();g.translate(2190,352);g.scale(side,1);
    for(const d of [135]){
      for(let i=-4;i<=4;i++){
        g.save();g.translate(d,0);g.scale(1,.68);g.rotate(3.14159);g.rotate(i*.27);
        shape("M40 -5L53 -6L53 6L40 5Z",i%2?"#856257":"#f2c78a","#85584b",1);
        g.restore();
      }
    }
    g.translate(95,-158);
    shape("M-47 -6Q0 31 47 -6",null,"#452d30",2);
    for(let i=-3;i<=3;i++){
      g.save();g.translate(i*12,12-1.2*i*i);g.rotate(-i*.19);
      shape("M-6 0H6L0 15Z",i%2?"#b34538":"#205f71",ink);
      shape("M-4 3H4L0 6Z","#ffe29a");
      g.restore();
    }
    g.restore();
  }
  // Sulcos interrompidos e estilhaços de cerâmica da carga.
  for(let x=2390;x<2990;x+=9){
    if(Math.sin(x*.054)<-.58)continue;
    for(const side of [-1,1]){
      const y=asterCenter(x)+side*13+3*Math.sin(x*.064);
      const a=(asterCenter(x+5)-asterCenter(x-5))/10+.19*Math.cos(x*.064);
      ellipse(x,y+1,6,1.5,"#ffe9a980",a);
      ellipse(x,y,6,1.3,"#76412677",a);
    }
  }
  for(const x of [2440,2536,2590,2720,2880,2940]){
    g.save();g.translate(x,asterCenter(x)+18);g.rotate(Math.cos(x));
    shape("M-7 -3L-1 -1L-3 4Z M1 1L8 -3L5 3Z","#61c5b4","#54404a");
    g.restore();
  }
  // Brasa na clareira, raízes do Ancião e o estandarte rasgado do goblin.
  g.save();g.translate(2660,292);
  for(const [x,y,k] of [[-14,1,.64],[12,1,.75],[0,0,1]]){
    g.save();g.translate(x,y);g.scale(k,k);
    ellipse(0,0,13,4,"#42252e77");
    shape("M-5 0L-3 -18H4L6 0Z","#ffd895",ink);
    shape("M-16 -12Q-7 -43 12 -24L17 -12Q0 -6 -16 -12Z","#c74225",ink,2);
    shape("M-13 -13Q0 -9 14 -13",null,"#ffac35",3);
    for(const j of [-1,0,1])ellipse(j*7,-23+5*j*j,2.5,2,cream);
    g.restore();
  }
  g.restore();
  g.save();g.translate(2810,290);
  shape("M-58 1Q-23 -7 -21 -31L-32 -53L-12 -42L-2 -77L11 -41L37 -59L21 -28Q26 -6 55 1L19 -2L7 6L-8 -3L-34 4L-24 -4Z","#653c2d",ink,2);
  shape("M-39 -4Q-3 -11 -10 -38M-17 0Q3 -10 1 -39M36 -4Q9 -9 15 -31",null,"#af713d",4);
  for(let i=0;i<17;i++){
    const x=Math.sin(i*2.4)*42,y=-51+15*Math.cos(i*1.3)-14*Math.cos(x/28);
    ellipse(x,y,18,12,"#244d38");
    ellipse(x-2,y-5,16,10,i%2?"#628e36":"#86a537");
    ellipse(x-6,y-11,8,2,"#b9d958");
  }
  shape("M0 -37L8 -27L0 -16L-8 -27Z","#bdef85",ink,2);
  g.restore();
  g.save();g.translate(2990,290);
  ellipse(0,0,21,4,"#42312477");
  shape("M-5 0L-2 -66L3 -72L5 0Z","#865437",ink,2);
  shape("M-20 -59H22L18 -22L6 -30L0 -18L-7 -31L-18 -24Z","#922939",ink,2);
  shape("M-25 -60H26",null,"#d6944d",4);
  shape("M-16 -49L-4 -45H5L16 -49L8 -39L3 -35H-4L-9 -39Z","#f2d99a");
  shape("M-7 -43L-2 -40M7 -43L2 -40",null,ink,2);
  g.restore();
  g.restore();
}
