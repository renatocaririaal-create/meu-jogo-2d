function fence(x, y, n) {
  for (let j of [5, 11]) {
    box(x, y - j, n * 12, 4, wood);
    box(x, y - j, n * 12, 2, "#e8a65b");
  }
  for (let i = 0; i <= n; i++) {
    let a = x + i * 12;
    box(a - 2, y - 15, 5, 17, wood);
    box(a - 1, y - 15, 3, 14, "#ba7843");
    box(a - 2, y - 15, 5, 2, cream);
  }
}
for (let i = 0; i < 18; i++) {
  let x = 568 + i * 6;
  box(x, 314, 6, 56, wood);
  box(x, 315, 5, 52, pick(["#c08552", "#d49555", "#dfa260"]));
  box(x, 316, 1, 50, cream);
}
fence(568, 317, 9);
fence(568, 371, 9);
function house(x, y, w, blue = false, solid = true) {
  let roof = blue
    ? ["#283c54", "#345475", "#43739a", "#69acbb"]
    : ["#702e37", "#ad4033", "#d75c39", "#ff9052"];
  oval(x, y, w / 2 + 10, 12, shade);
  box(x - w / 2, y - 54, w, 55, ink);
  box(x - w / 2 + 3, y - 52, w - 6, 47, "#f7cf89");
  for (let j = 0; j < 4; j++)
    box(x - w / 2 + 3, y - 47 + j * 11, w - 6, 2, "#df9b62");
  for (let a of [-w / 2 + 2, -14, 10, w / 2 - 7]) {
    box(x + a, y - 50, 6, 48, wood);
    box(x + a, y - 48, 2, 45, "#a55e39");
  }
  for (let a of [x - w * 0.31, x + w * 0.31]) {
    box(a - 10, y - 33, 20, 21, wood);
    box(a - 8, y - 31, 16, 16, ink);
    for (let i of [-6, 1])
      for (let j of [-29, -22]) box(a + i, y + j, 5, 6, "#ffdb70");
    box(a - 12, y - 13, 24, 4, "#98513c");
    for (let i = 0; i < 18; i++) {
      let b = a - 10 + R(21);
      box(b, y - 16, 3, 4, "#47744a");
      box(b, y - 17 - R(3), 3, 3, pick(["#f76655", "#fff7bd"]));
    }
  }
  box(x - 11, y - 28, 22, 28, ink);
  oval(x, y - 28, 11, 8, ink);
  for (let i = -9; i < 10; i += 4) box(x + i, y - 29, 3, 28, "#9b5133");
  box(x + 5, y - 14, 3, 3, cream);
  box(x - 15, y, 30, 4, "#986948");
  box(x - 17, y + 4, 34, 3, "#edbd80");
  box(x + w / 4, y - 94, 14, 28, wood);
  box(x + w / 4 - 2, y - 94, 18, 5, "#e49867");
  for (let j = 0; j < 10; j++) {
    let a = x - w / 2 + 9 - j * 2,
      b = y - 86 + j * 5;
    box(a - 2, b, w - 14 + j * 4, 8, roof[0]);
    for (let i = a; i < x * 2 - a; i += 8) {
      box(i, b, 7, 6, roof[1]);
      box(i, b, 7, 4, roof[2]);
      box(i, b, 6, 1, roof[3]);
    }
  }
  for (let j = 0; j < 27; j++) {
    box(x - j, y - 73 + j, 2 * j + 1, 2, wood);
    if (j > 4) box(x - j + 4, y - 73 + j, 2 * j - 7, 2, "#ffd28b");
  }
  for (let d of [-1, 1]) {
    line(x, y - 77, x + 30 * d, y - 47, 5, ink);
    line(x, y - 78, x + 30 * d, y - 48, 3, roof[3]);
  }
  oval(x, y - 54, 8, 8, wood);
  oval(x, y - 54, 6, 6, "#ffdb66");
  box(x - 1, y - 60, 2, 13, wood);
  box(x - 6, y - 55, 13, 2, wood);
  if (blue)
    for (let d of [-1, 1]) {
      let a = x + d * 48;
      box(a - 7, y - 44, 14, 33, "#8e2c39");
      box(a - 5, y - 44, 10, 30, "#cf4140");
      for (let j = -5; j <= 5; j++)
        box(
          a - 4 + Math.abs(j),
          y - 29 + j,
          9 - 2 * Math.min(4, Math.abs(j)),
          1,
          cream,
        );
    }
  if(solid) blocks.push({ x, y: y + 4, w: w / 2, h: 85 });
}
for (let x of [164, 320, 484]) house(x, 258, x === 320 ? 124 : 96, x === 320);
for (let x of [165, 477]) house(x, 527, 104, x === 165);
for (let [x, y, n] of [
  [210, 285, 4],
  [381, 285, 4],
  [374, 421, 11],
  [140, 411, 10],
  [35, 272, 5],
]) {
  fence(x, y, n);
  blocks.push({ x: x + n * 6, y, w: n * 6, h: 8 });
}
for (let [x, y, w] of [
  [164, 258, 96],
  [320, 258, 124],
  [484, 258, 96],
  [165, 527, 104],
  [477, 527, 104],
]) {
  g.save();
  g.translate(x, y);
  for (let d of [-1, 1]) {
    let a = d * w * 0.31;
    glow(a, -25, 19, "#ffce58a6", "#ff9a2300");
    for (let j = 0; j < 10; j++)
      flower(a + R(21) - 10, -14 - R(5), pick(petals));
    for (let j = 0; j < 8; j++) tuft(d * (24 + R(33)), R(5), 6, grass);
    for (let j = 0; j < 11; j++)
      flower(d * (24 + R(31)), R(6) - 3, pick(petals));
    let l = 17 * d;
    box(l - 2, -30, 5, 10, ink);
    box(l - 1, -28, 3, 6, "#fff39d");
    glow(l, -25, 11, "#ffcd4dd6", "#ff962600");
  }
  shape("M-12 0V-26Q0 -43 12 -26V0", null, "#452337", 2);
  shape("M-9 -22Q0 -35 9 -22Z", "#ffda70", wood);
  for (let a of [-7, 7])
    for (let b of [-16, -6]) ellipse(a, b, 2, 0.8, "#432738");
  if(y===258 && x!==320){
    if(x===484){
      for(let i=-5;i<=5;i++){
        g.save();g.translate(i*7,-42);
        shape("M-3 -6H3L3.6 3Q0 10 -3.6 3Z",i%2?"#216c72":"#ffedb6","#673645",.45);
        shape("M-3 2H3",null,"#efbd69",.8);g.restore();
      }
      shape("M-8 -63L0 -69L8 -63L0 -54Z","#207384","#ffdc88",1.4);
      shape("M-6 -63L0 -68L2 -63L0 -56Z","#7ce5cc");
    } else {
      shape("M-12 -68H12V-59L0 -50L-12 -59Z","#393747","#edac5b",1.5);
      shape("M-9 -65H9L5 -61H2L1 -59L6 -56H-6L-2 -59L-4 -61Z","#ffcf77");
      for(let d of [-1,1]){
        g.save();g.translate(29*d,-5);
        shape("M-8 -8H8L4 0H-4Z","#453347","#c08258");
        shape("M-6 -8Q-9 -12 -4 -17L-3 -12Q2 -16 1 -22Q10 -15 5 -8Z","#ff793b");
        shape("M-4 -8L0 -16L4 -8Z","#fff694");
        glow(0,-12,15,"#ffb12694","#ffaa0000");g.restore();
      }
    }
  }
  if (x === 320) {
    shape(
      "M-11 -65L0 -69L11 -65L9 -50L0 -43L-9 -50Z",
      "#18465d",
      "#ffd175",
      1.7,
    );
    shape("M0 -66L2 -58L8 -57L2 -54L0 -47L-2 -54L-8 -57L-2 -58Z", "#ffda75");
    for (let d of [-1, 1]) {
      g.save();
      g.translate(49 * d, -43);
      shape("M-7 0H7V29L0 35L-7 29Z", "#993347", "#f9c668");
      shape("M0 4L2 12L6 14L2 16L0 24L-2 16L-6 14L-2 12Z", "#ffdd8c");
      g.restore();
    }
  }
  g.restore();
}
for (let [x, y] of [
  [128, 289],
  [198, 288],
  [268, 302],
  [374, 299],
  [452, 313],
  [507, 318],
  [103, 382],
  [225, 399],
  [420, 405],
  [479, 392],
  [535, 399],
  [705, 407],
  [841, 303],
  [945, 395],
  [1180, 331],
]) {
  for (let n = 0; n < 13; n++)
    tuft(x + R(35) - 17, y + R(13) - 6, 5 + R(8), grass);
  let c = pick(petals);
  for (let n = 0; n < 30; n++)
    flower(x + R(40) - 20, y + R(13) - 7, n % 3 ? c : "#fff6d3");
}
for (let [x, y] of [
  [265, 310],
  [375, 310],
  [562, 364],
  [693, 364],
  [279, 415],
  [360, 415],
]) {
  add(x, y, 0, 0, () => {
    g.save();
    g.translate(x, y);
    ellipse(3, 0, 7, 2, shade);
    box(-2, -29, 4, 29, ink);
    box(-1, -24, 1, 22, "#ab7143");
    box(-4, -4, 8, 4, wood);
    shape("M-5 -26L-6 -38H6L5 -26Z", "#ffb735", ink, 1.8);
    shape("M-8 -38L0 -46L8 -38Z", "#244951", ink);
    box(-2, -36, 4, 9, "#fffabc");
    glow(0, -32, 17 + Math.sin(t * 4 + x), "#ffd965bf", "#ff972300");
    g.restore();
  });
}
