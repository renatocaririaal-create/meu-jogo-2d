// Duas trilhas de terra ligam a estrada às clareiras sem fechar a passagem.
{
  const original=seed;
  for (const [x,y,north] of [[815,492,false],[1090,202,true]]) {
    const y0=path(x);
    for(let j=0;j<95;j++){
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
