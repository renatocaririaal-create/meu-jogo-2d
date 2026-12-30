// Duas descobertas independentes. A bênção é derivada da máscara, nunca acumulada.
if(![0,1,2,3].includes(p.grove))p.grove=0;
const groveRoots=[
  {x:794,y:468,bit:1,name:"Raiz do Sol",color:"#ffca57",dir:1},
  {x:1111,y:229,bit:2,name:"Raiz da Lua",color:"#87faff",dir:-1}
];
function rootNear(){
  return groveRoots.find(r=>!(p.grove&r.bit)&&dist(p,r)<43);
}
function rootHint(){
  return ["Procure luzes nas trilhas do Bosque do Sino, após a ponte.",
    "Siga a trilha ao norte antes da mina. Procure a luz azul.",
    "Pegue o primeiro caminho ao sul após a ponte. Procure a luz dourada.",
    "Bênção das Raízes • +8 de vida máxima. Abra Mochila → Grupo → Raposa espiritual."][p.grove];
}
function hearRoot(r){
  const last=p.grove!==0;
  dialog(r.name,(r.bit===1?"Uma raposa de luz surge da casca. Ela deixa no seu pulso uma pegada quente e olha para o norte.":"A lua aparece na seiva. Sob a superfície, uma raposa bate com a pata no gelo.")+
    (last?"<br><br>As duas árvores dividem o mesmo coração. A raposa salta para fora da madeira e corre livre entre as flores.":"<br><br>Uma inscrição diz “Dois troncos. Uma só sombra.”"),
    [[last?"Libertar a raposa · +8 de vida máxima":"Despertar a raiz",()=>{
      if(rootNear()!==r)return;
      p.grove|=r.bit;
      if(p.grove===3)p.hp=Math.min(max(),p.hp+8);
      return ()=>say(rootHint());
    }]]);
}
function drawRoots(X,Y){
  for(const r of groveRoots){
    if(r.x<X-95||r.x>X+vw+95||r.y<Y-100||r.y>Y+vh+115)continue;
    const active=p.grove&r.bit;
    g.save();g.translate(r.x,r.y);
    ellipse(0,1,17,5,"#16283766");
    shape("M-18 3Q-8 -2 -9 -12L-13 -25L-5 -20L0 -28L4 -15L12 -23L8 -6L16 3L6 1L1 5L-5 0Z",fade(0,-27,0,29,"#985735","#38263a"),ink,1);
    shape("M-14 1L-5 -4L-6 -16M12 1L5 -5L8 -17",null,"#d49255",1.5);
    glow(0,-14,active?11:24,r.color);
    shape("M0 -23L6 -13L0 -5L-6 -13Z",active?r.color:"#243242",r.color,1.4);
    ellipse(0,-14,2,3,cream);
    if(!active){
      for(let j=0;j<10;j++){
        const f=(j/10+t*.14)%1;
        const x=-r.dir*21*f+6*Math.sin(f*6.28+t),y=-r.dir*f*103;
        glow(x,y,7,r.color);ellipse(x,y,1.5,1.5,cream);
      }
      if(!chiming&&!enemies.some(e=>live(e)&&e.warn>0&&dist(e,r)<90))tag(0,(r.bit===1&&stagOpen()?-48:-32)+Math.sin(t*3),r.name,r.color);
    }else if(p.grove===3&&p.foxMode==="rest"&&r.bit===1){
      const x=Math.sin(t*1.2)*32;
      g.translate(x,17-Math.abs(Math.sin(t*7))*4);g.scale(Math.cos(t*1.2)>0?1:-1,1);
      glow(0,-5,19,r.color);
      shape("M-5 -6Q-17 -16 -20 -9Q-16 0 -6 -2L-5 2L-2 -2H4L6 2L7 -5L13 -8L8 -10L6 -16L3 -10L0 -14L1 -8Z",r.color,"#6e4146",.8);
      ellipse(6,-9,1,1,ink);ellipse(-17,-9,3,2,cream);
    }
    g.restore();
  }
}
