// A trilha contorna o ninho pelo nascente e entra no vão dos pinheiros.
function silkTrail68(){
  g.save();
  g.lineCap="round";
  const bend="M426 396C421 477 500 466 465 589Q447 654 425 685Q383 735 292 705L196 692";
  for(const [w,c] of [[47,"#ac86463d"],[40,"#b78b56b0"],[34,"#d9b679ed"]]){
    shape(bend,null,c,w);
    shape("M464 583Q411 628 355 602",null,c,w*.66);
  }
  trailSoil68();
  waySign(530,496,"↓ Fenda");
  // A cor da fluorita se repete dentro da gruta.
  for(const [x,y] of [[493,502],[496,584],[411,659],[305,677],[165,690],[226,687]]){
    g.save();g.translate(x,y);
    ellipse(0,0,15,5,"#2a2839a0");
    shape("M-13 0L-9 -13L4 -16L13 -5L10 2Z","#47425a",ink);
    shape("M-8 -6L-13 -22L-5 -17L0 -31L6 -23L3 -5Z","#388ba0",ink);
    shape("M-5 -17L0 -31L2 -22L-2 -7Z","#a6fcf5");g.restore();
  }
  shape("M158 651Q192 576 231 650L212 621L186 610L168 621Z","#36384e",ink);
  shape("M184 615L198 607L208 619L197 634Z","#3b8da7",ink);
  shape("M184 615L198 607L197 634Z","#a8fcff");
  g.translate(355,602);
  ellipse(0,1,49,20,"#354339");
  for(const d of [-1,1]){
    g.save();g.scale(d,1);
    shape("M4 -45Q32 -41 34 -67Q51 -27 32 -17Q51 -17 57 7Q32 -9 26 4L4 17Q39 -10 4 -45Z","#704437","#3e3035",2);
    shape("M34 -55Q38 -39 26 -24M31 -13L46 -8",null,"#d39658",3);
    for(let j=0;j<5;j++){
      shape("M32 -38Q31 -5 -29 0",null,"#dafafa98",1+j*.1);
      g.translate(1,4);
    }
    g.restore();
  }
  ellipse(0,-1,29,14,"#a8c4c7");ellipse(0,-4,25,10,"#39435b");
  shape("M-28 -3Q0 18 28 -3M-25 6Q0 15 25 2",null,"#eeffff",2);
  g.restore();
}
function drawNest68(){
  if(p.nest68===1){
    glow(355,596,45+4*Math.sin(t*3),"#fff7ac96");
    tag(355,525,"Ninho de seda",cream);
  }else if(p.nest68===2){
    for(const [x,y] of [[355,591],[344,597],[365,597]]){
      ellipse(x,y,6,8,"#ebc796");ellipse(x-1,y-3,3,3,"#fffed8");
    }
  }
}
function prismWalk68(){
  g.save();
  // Sulcos interrompidos no piso para preservar a leitura dos feixes ativos.
  for(const [x,y,X,Y,n] of [[312,348,390,461,7],[390,461,650,461,14],[650,461,650,257,11]]){
    for(let i=2;i<n-1;i++){
      const u=i/n;
      g.save();g.translate(x+(X-x)*u,y+(Y-y)*u);
      shape("M-7 0L0 -4L7 0L0 4Z","#222c47","#5e718a",1.5);
      g.restore();
    }
  }
  for(const [x,y] of [[302,348],[390,461],[650,461],[650,257]]){
    g.save();g.translate(x,y);
    for(const d of [-1,1]){
      g.save();g.scale(1,d);
      shape("M-33 8L-20 16H20L33 8",null,"#8298b2",2);
      shape("M-5 16L0 12L5 16L0 20Z","#b2dae3",ink);g.restore();
    }
    g.restore();
  }
  g.restore();
}

// Amostras das curvas da estrada. Gerador local para não alterar as árvores.
function trailSoil68(){
  let state=68351;
  const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  const mix=(a,b,u)=>a+(b-a)*u;
  for(const [n,r,points] of [
    [103,19,[426,396,421,477,500,466,465,589]],
    [53,19,[465,589,447,654,425,685]],
    [71,19,[425,685,383,735,292,705]],
    [48,19,[292,705,196,692]],
    [58,12,[464,583,411,628,355,602]]
  ]){
    function at(u){
      const q=points.slice();
      for(let m=q.length-2;m>0;m-=2)for(let k=0;k<m;k++)q[k]=mix(q[k],q[k+2],u);
      return q;
    }
    for(let j=0;j<n;j++){
      const [x,y]=at(j/n),[X,Y]=at((j+1)/n),a=Math.atan2(Y-y,X-x);
      for(const d of [-1,1]){
        const edge=d*(r+2*Math.sin(j*.28+d)+random()*5-2);
        const h=x-Math.sin(a)*edge,v=y+Math.cos(a)*edge;
        ellipse(h,v,3+random()*5,1+random()*3,random()<.5?"#c8a467ac":"#7290449c",a);
        if(random()<.065 && !(x>442&&y>565&&y<612)){
          g.save();g.translate(h,v);
          ellipse(0,0,6,2,"#395a3da0");
          shape("M-3 0L-6 -6L-1 -3L0 -9L2 -3L6 -5L3 0Z","#548336");
          shape("M-1 0L-3 -4L0 -2L3 -6L2 0Z","#b8d95f");
          g.restore();
        }
        for(let k=0;k<3;k++){
          const offset=edge*random();
          ellipse(x-Math.sin(a)*offset,y+Math.cos(a)*offset,.7+random()*2.5,.4+random(),
            random()<.5?"#fff1b747":"#975f3940",-.3);
        }
      }
    }
  }
}
