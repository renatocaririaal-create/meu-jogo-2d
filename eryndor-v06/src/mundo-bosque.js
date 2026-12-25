// Ramal sul. Um só contorno, com a boca mais larga e o fim dissolvido na clareira.
function southTrail(x,y0,end){
  const start=y0+12, length=end-start;
  const center=k=>x+9*Math.sin(2*Math.PI*k+0.28)+2;
  const width=k=>10.4+7.5*Math.exp(-k*14)+1.15*Math.sin(11*k)+2*k*k;
  const edge=(side,k)=>center(k)+side*(width(k)+.68*Math.sin(k*37+side));
  const rows=[];
  for(let i=0;i<=88;i++){
    const k=i/88;
    rows.push({y:start+k*length,left:edge(-1,k)-rand()*1.8,right:edge(1,k)+rand()*1.8});
  }
  const earth=document.createElement("canvas");
  earth.width=64*3;
  earth.height=(length+2)*3;
  const previous=g;
  g=earth.getContext("2d");
  g.scale(3,3);
  g.translate(32-x,1-start);
  for(const [margin,color] of [[3,"#9a793e66"],[1.6,"#a37140"],[0,"#c9985e"],[-1.5,"#e5bd79"]]){
    g.beginPath();
    for(const row of rows)g.lineTo(row.left-margin,row.y);
    for(let i=rows.length-1;i>=0;i--)g.lineTo(rows[i].right+margin,rows[i].y);
    g.closePath();
    g.fillStyle=color;
    g.fill();
  }
  for(let i=0;i<450;i++){
    const k=rand(),side=rand()<.5?-1:1;
    const v=start+length*k,u=center(k)+side*rand()*width(k);
    ellipse(u,v,.35+rand()*2.65,.3+rand()*.86,
      pick(["#ffe8ac99","#bb834b4d","#f9d593","#fff2bf85"]),rand()*.65-.32);
  }
  for(let i=0;i<235;i++){
    const k=rand(),side=rand()<.5?-1:1;
    const v=start+length*k,u=edge(side,k);
    ellipse(u+side*(rand()*4-2),v,.5+rand()*1.45,rand()*2.6+.45,
      pick(["#9d6d3c8f","#c79454a8","#fae5a19c","#ffe8b78e"]),rand()-.5);
    if(R(6)===0)tuft(u+side*(3+rand()*2),v,2+rand()*1.8,grass);
  }
  for(let i=0;i<23;i++){
    const k=(i+.8*rand())/23;
    stone(center(k)+(i%2?1:-1)*(rand()*7+.7),start+length*k,
      2.4+rand()*3.8,1.6+rand()*1.6,rand()*.74-.37);
  }
  const blend=g.createLinearGradient(0,start,0,end);
  for(const [at,opacity] of [[0,0],[.045,1],[.77,1],[.91,.6],[1,0]])
    blend.addColorStop(at,"rgba(0,0,0,"+opacity+")");
  g.globalCompositeOperation="destination-in";
  g.fillStyle=blend;
  g.fillRect(x-32,start-1,64,length+2);
  g=previous;
  g.drawImage(earth,x-32,start-1,64,length+2);
}
// Duas trilhas de terra ligam a estrada às clareiras sem fechar a passagem.
{
  const original=seed;
  for (const [x,y,north] of [[815,492,false],[1090,202,true]]) {
    const y0=path(x);
    if(!north){
      southTrail(x,y0,y);
      // Mantém a distribuição original de pedras, flores e vegetação fora do ramal.
      seed=1327639681;
    } else for(let j=0;j<95;j++){
      const k=j/94, u=x+9*Math.sin(k*6.28), v=y0+(y-y0)*k;
      ellipse(u,v,12+R(4),4,"#af804b55");
      ellipse(u,v,8+R(3),3,"#efc47aa3");
      for(let d of [-1,1]){
        if(R(4)===0)tuft(u+d*17,v,3,grass);
        if(R(5)===0)stone(u+d*R(10),v,4,2,rand());
      }
    }
    ellipse(x,y,59,42,north?"#597d9277":"#ae723e66");
    for(let j=0;j<78;j++){
      const a=j*2.4,b=rand();
      const dx=x+Math.sin(a)*b*61,dy=y+Math.cos(a)*b*42;
      ellipse(dx,dy,1+R(6),.8+rand()*2,north?"#ceeeff99":"#873e2355",a);
      if(b>.74)flower(dx,dy,north?"#cfb2ff":"#ffbe43");
    }
  }
  seed=original;
}
for (let y = 43; y < 770; y += 50)
  for (let x = 10; x < W + 35; x += 49) {
    let a = x + R(23),
      b = y + R(18);
    if (
      Math.abs(a - river(b)) < 83 ||
      Math.abs(b - path(a)) < 48 ||
      Math.abs(a - 320) < 55
    )
      continue;
    if (
      b < 165 ||
      b > 595 ||
      a < 82 ||
      (a > 730 && Math.abs(b - path(a)) > 110) ||
      a > 1230
    )
      {
        const style=pick([0,1,0,1,2]);
        if ((Math.abs(a-815)<73 && b>394 && b<600) ||
            (Math.abs(a-1090)<76 && b<323 && b>130)) continue;
        tree(a,b,style);
      }
  }
for (let [x, y] of [
  [103, 287],
  [229, 292],
  [409, 299],
  [547, 289],
  [92, 480],
  [256, 455],
  [389, 466],
  [530, 450],
  [706, 304],
  [740, 435],
])
  tree(x, y, x == 409 || x == 256 ? 2 : 1);
