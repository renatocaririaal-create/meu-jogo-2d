function ellipse(x, y, w, h, c, angle = 0) {
  g.fillStyle = c;
  g.beginPath();
  g.ellipse(x, y, w, h, angle, 0, 7);
  g.fill();
}
function glow(x, y, r, color, end = "#ffffff00") {
  let l = g.createRadialGradient(x, y, 0, x, y, r);
  l.addColorStop(0, color);
  l.addColorStop(1, end);
  g.fillStyle = l;
  g.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function fade(x, y, w, h, a, b) {
  let f = g.createLinearGradient(x, y, x + w, y + h);
  f.addColorStop(0, a);
  f.addColorStop(1, b);
  return f;
}
function shape(path, c, s, w = 1) {
  let q = new Path2D(path);
  if (c) {
    g.fillStyle = c;
    g.fill(q);
  }
  if (s) {
    g.strokeStyle = s;
    g.lineWidth = w;
    g.stroke(q);
  }
}
function tuft(x, y, r, colors) {
  ellipse(x + 1, y, r, r * 0.48, "#19372e55");
  for (let i = 0; i < r * 3; i++) {
    let a = rand() * 6.28,
      d = Math.sqrt(rand()) * r,
      b = Math.sin(a) * d,
      u = x + Math.cos(a) * d,
      v = y + b * 0.55;
    ellipse(
      u,
      v,
      1.85,
      0.86,
      colors[clamp(Math.floor(2 + (b / r) * 2 + rand()), 0, colors.length - 1)],
      rand() * 2 - 1,
    );
  }
}
function flower(x, y, c) {
  ellipse(x, y + 2, 2, 1, "#21463488");
  ellipse(x - 0.8, y + 1.5, 1.6, 0.6, "#30693b", 0.7);
  for (let i = 0; i < 5; i++)
    ellipse(
      x + Math.cos(i * 1.26) * 0.87,
      y + Math.sin(i * 1.26) * 0.87,
      0.74,
      0.72,
      c,
    );
  ellipse(x, y, 0.6, 0.6, "#ffbf35");
}
const grass = ["#d7e574", "#a2c953", "#72a942", "#408449", "#216349"],
  petals = ["#fff6ce", "#ffd457", "#f88c95", "#fff9ed", "#a7b5ff"];
// Pinceladas e touceiras estáticas sem alterar a distribuição das colisões.
{
  const initialSeed = seed;
  for (let i=0;i<8600;i++) {
    const x=R(W), y=R(H), edge=Math.abs(y-path(x));
    if (Math.abs(x-river(y))<49 || edge<24 ||
        Math.abs(x-320)<20 || ([164,484].some(a=>Math.abs(x-a)<19)&&y>250&&y<path(x))) continue;
    const wet=Math.sin(x/85)+Math.cos(y/48)+Math.sin((x+y)/53);
    if (i<850) ellipse(x,y,7+R(23),2+R(8),wet>0?"#1a594e26":"#ead96124",-.28);
    const color=wet>0?"#22664888":"#e3ef8899";
    for(let j=0;j<3;j++) ellipse(x+j*1.6,y+rand(),.48,1+rand()*2,color,j*.33-.56);
    if(edge<30 && R(4)===0) tuft(x,y,3,grass);
  }
  seed=initialSeed;
}
for (let i = 0; i < 370; i++) {
  let x = R(W),
    y = R(H),
    c = pick(petals);
  if (
    Math.abs(y - path(x)) < 36 ||
    (Math.abs(x - 320) < 85 && y < 410) ||
    Math.abs(x - river(y)) < 43
  )
    continue;
  for (let j = 0; j < 8; j++) {
    const a=x+R(22), b=y+R(10);
    if(b<390 || Math.abs(a-320-6*Math.sin(b/40))>18) flower(a,b,c);
    else flower(a+39,b,c);
  }
}
function stone(x, y, w, h, a = 0) {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  let q = new Path2D();
  q.roundRect(-w / 2, -h / 2, w, h, Math.min(2, h / 3));
  g.translate(0, 0.9);
  g.fillStyle = "#926645a8";
  g.fill(q);
  g.translate(0, -0.9);
  g.fillStyle = fade(
    0,
    -h / 2,
    0,
    h,
    pick(["#fff2c8", "#ecd4ac", "#f6dda9", "#ffe7ba"]),
    "#c49a73",
  );
  g.fill(q);
  g.strokeStyle = "#ffeecc88";
  g.lineWidth = 0.45;
  g.stroke(q);
  g.restore();
}
for (let i = 0; i < 1100; i++) {
  let x = R(W),
    y = path(x) + R(41) - 20;
  if (Math.abs(x - river(y)) < 55) continue;
  ellipse(
    x,
    y,
    1 + rand() * 4,
    0.4 + rand() * 1.2,
    pick(["#f8d699", "#c8905866", "#f8dfb4"]),
  );
}
for (let i = 0; i < 310; i++) {
  let x = R(W);
  if (Math.abs(x - river(path(x))) > 56)
    stone(x, path(x) + R(36) - 18, 4 + R(6), 2 + R(3), rand() * 0.4 - 0.2);
}

// Elden • Terra, bordas e pedras. Preserva a sequência do mapa.
{
 const keep=seed;
 for(let x=0;x<W;x+=2){
   if(Math.abs(x-river(path(x)))<49)continue;
   for(const d of [-1,1]){
     const y=path(x)+d*(21+Math.sin(x*.1)*1.6+rand()*2);
     if([164,320,484].some(a=>Math.abs(x-a)<19 && (d<0||a===320)))continue;
     ellipse(x,y,4+rand()*4,1+rand()*3,'#a16c3940',.18*Math.cos(x/100));
     ellipse(x,y+d*2,rand()*4,rand()*2,'#a8bd59aa');
     if(R(3)===0)tuft(x,y+d*3,3,grass);
     ellipse(x,y-d*rand()*7,rand()*2+.4,.8,'#fff3bbad');
   }
 }
 for(let y=392;y<680;y+=2){
   let x=320+Math.floor(6*Math.sin(y/40));
   for(const d of [-1,1]){
     ellipse(x+d*13,y,3+rand()*2,4,'#99583430');
     ellipse(x+d*(15+rand()*2),y,rand()*3,3,'#9da952ae');
     if(R(3)===0)tuft(x+d*17,y,3,grass);
     ellipse(x+d*7,y,2,4,'#fff1b425');
     ellipse(x+d*R(14),y,1+rand()*2,.7,'#ffe6a3af');
   }
   if(R(3)===0)stone(x+R(20)-10,y,3+R(6),2+rand()*2,rand()-.5);
 }
 seed=keep;
}
g.save();
g.translate(320, 342);
g.scale(1, 0.71);
ellipse(0, 0, 76, 76, "#ac7751");
for (let r = 72; r > 5; r -= 7) {
  let n = Math.round((r * 6.28) / (r > 60 ? 11 : 9));
  for (let j = 0; j < n; j++) {
    let a = ((j + r * 0.33) * 6.28) / n;
    stone(
      Math.cos(a) * r,
      Math.sin(a) * r,
      (r * 6.28) / n - 0.5,
      6.5,
      a + 1.571,
    );
  }
}
// Mosaico de esmalte e latão
for(const [r,c] of [[60,"#544052"],[59,"#ffd480"],[58,"#195467"],[52,"#ffe296"],[51,"#493744"]]){
 g.beginPath();g.arc(0,0,r,0,7);g.strokeStyle=c;g.lineWidth=r===58?11:1.3;g.stroke();
}
for(let i=0;i<48;i++){
 g.rotate(Math.PI/24);
 shape("M-2 57L0 54L2 57L0 61Z",i%3?"#64bcb5":"#ffdb83");
}
for(let r of [63,52,29,27]) {
  g.beginPath();
  g.arc(0, 0, r, 0, 7);
  g.strokeStyle = "#815036aa";
  g.lineWidth = 1;
  g.stroke();
}
for (let j = 0; j < 8; j++) {
  g.rotate(Math.PI / 4);
  shape(
    "M-5 -20 L0 -54 L5 -20Z",
    j % 2 ? "#257287" : "#17455b",
    "#fff2bd",
    0.7,
  );
  shape("M0 -54 L5 -20 L0 -23Z", "#ecc988");
}
ellipse(0, 0, 21, 21, "#966545");
ellipse(0, 0, 19, 19, "#f6d993");
ellipse(0, 0, 16, 16, "#699b9a");
shape("M0 -15L4 -4L14 0L4 4L0 15L-4 4L-14 0L-4 -4Z", "#fff4bd");
g.restore();
for (let x of [164, 320, 484])
  for (let i = 0; i < (x == 320 ? 5 : 8); i++)
    for (let j = -1; j < 2; j++)
      stone(x + j * 10 + Math.sin(i) * 2, 267 + i * 6, 9.5, 5.3);
for (let y = 3; y < H; y += 3) {
  if (y > 304 && y < 380) continue;
  for (let d of [1, -1]) {
    let x = river(y) + d * (39 + rand() * 5);
    if (R(3) == 0) stone(x, y, 5 + R(6), 4 + R(3), rand());
    if (R(3) == 0) tuft(x + d * 5, y, 5, grass);
    if (R(5) == 0) {
      ellipse(x - d * 10, y, 4, 2, "#215d55");
      ellipse(x - d * 10, y - 1, 4, 2, "#7cc44b");
      flower(x - d * 10, y - 2, "#ffb4b1");
    }
  }
}
