const canopies = [];
function crown(s) {
  let spr = document.createElement("canvas");
  spr.width = 336;
  spr.height = 348;
  let old = g;
  g = spr.getContext("2d");
  g.scale(3, 3);
  g.translate(55, 111);
  let c = [
    [
      "#133d40",
      "#185748",
      "#217555",
      "#389150",
      "#64ab4b",
      "#9bcb54",
      "#d7e86d",
    ],
    [
      "#153448",
      "#165047",
      "#226d49",
      "#408840",
      "#74a936",
      "#accc42",
      "#e1e768",
    ],
    [
      "#662641",
      "#952e3c",
      "#c84639",
      "#ea6536",
      "#ff8a39",
      "#ffb441",
      "#ffe27c",
    ],
    ["#5a304b","#863355","#b3446c","#db6686","#f78da2","#ffb7b2","#fff2ce"],
  ][s];
  shape(
    "M-14 0 Q-2 -6 -9 -29 L-27 -53 L-5 -38 L0 -60 L6 -39 L26 -52 Q1 -28 7 -6 L15 0 L4 -2 L0 1 L-5 -3Z",
    fade(-8, -12, 15, 0, "#9e5738", "#41273a"),
    "#382638",
    1.5,
  );
  shape("M-10 -2 Q0 -9 -8 -31 L-5 -28 L-2 -12Z", "#e39753");
  for (let [x, y, r] of [
    [0, -48, 29],
    [-22, -50, 21],
    [23, -51, 22],
    [7, -65, 26],
    [-14, -69, 24],
    [19, -76, 18],
    [-2, -86, 19],
  ]) {
    ellipse(x, y, r, r * 0.83, c[0]);
    for (let j = 0; j < 34; j++) {
      let a = j * 0.73,
        b = (1 - j / 39) * r,
        dx = Math.cos(a) * b,
        dy = Math.sin(a) * b * 0.76 - 3,
        k = clamp(Math.round(2 - ((dx * 0.45 + dy) / r) * 2.4 + rand()), 1, 5),
        z = 5 + R(5);
      ellipse(x + dx, y + dy, z, z * 0.84, c[k - 1]);
      ellipse(x + dx - 1, y + dy - 2, z - 1, z * 0.75, c[k]);
      for (let i = 0; i < 24; i++) {
        let u = rand() * 2 - 1,
          v = rand() * 2 - 1;
        if (u * u + v * v > 1) continue;
        ellipse(
          x + dx + u * z - 1,
          y + dy + v * z * 0.8 - 3,
          1 + rand() * 2,
          0.65 + rand(),
          c[clamp(k + Math.floor(rand() * 2 - v - 0.2), 0, 6)],
          rand() * 2 - 1.35,
        );
      }
    }
  }
  g = old;
  return spr;
}
for (let i = 0; i < 9; i++) canopies.push(crown(i % 3));
const blossomSeed=seed;
const blossoms=crown(3);
seed=blossomSeed;
function tree(x, y, s) {
  let spr = canopies[s + 3 * R(3)],
    z = 0.81 + rand() * 0.29;
  if(x===409||x===256) spr=blossoms;
  const k=seed;
  for(let i=0;i<75;i++){
    const a=x+14+rand()*58-29,b=y+rand()*18-7;
    ellipse(a,b,rand()*6+1,1+rand()*1.6,"#1439521a",.32);
    if(spr===blossoms)ellipse(a-11,b,1.55,.75,i%2?"#ffabac":"#fff4cf",rand()*3);
  }
  seed=k;
  for (let i = 0; i < 6; i++)
    ellipse(x + 13, y + 3, 40 - i * 3, 15 - i * 1.6, "#15334424", 0.12);
  for (let i = 0; i < 8; i++) {
    let a = x - 23 + R(47),
      b = y + R(7);
    tuft(a, b, 4 + R(4), grass);
    if (i % 2) flower(a, b - 2, pick(petals));
  }
  add(x, y, 9, 12, () => {
    g.save();
    const dx=Math.abs(x-p.x),dy=y-p.y;
    if(dx<80&&dy>0&&dy<150){
      const strength=clamp((72*z+8-dx)/22,0,1)*clamp((120*z+18-dy)/28,0,1);
      g.globalAlpha*=1-.65*strength*clamp(dy/18,0,1);
    }
    const scout=enemies[3];
    if(live(scout)&&(scout.seedRun||scout.stunned>0)&&Math.abs(x-scout.x)<65&&y>scout.y&&y-scout.y<132)
      g.globalAlpha=Math.min(g.globalAlpha,.19);
    g.translate(x,y);
    g.transform(x===229?.85:1,0,.019*Math.sin(t*1.45+x*.03),1,0,0);
    g.translate(-x,-y);
    if (x%3===0) {
      g.translate(2*x,0);
      g.scale(-1,1);
    }
    g.drawImage(
      spr,
      x - 55 * z,
      y - 111 * z,
      112 * z,
      116 * z,
    );
    g.restore();
  });
}
