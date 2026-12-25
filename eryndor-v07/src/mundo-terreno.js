const ink = "#292839",
  wood = "#714033",
  cream = "#ffe5a2",
  shade = "#16364555",
  river = (y) => 625 + Math.floor(18 * Math.sin(y / 56)),
  path = (x) => 340 + Math.round(26 * Math.sin((x - 320) / 110));
g.scale(3, 3);
box(0, 0, W, H, "#79af62");
for (let i = 0; i < 2300; i++)
  oval(
    R(W),
    R(H),
    12 + R(40),
    5 + R(18),
    pick(["#477f4b22", "#d5d95b25", "#559e4e33"]),
  );
for (let i = 0; i < 26000; i++) {
  let x = R(W),
    y = R(H),
    c = pick(["#619d4f", "#b4d95e", "#79b355", "#cee16b"]);
  ellipse(x,y,(R(3)+1)*.65,.44,c+"80",-.4);
  if (i % 4 == 0) {
    ellipse(x,y-1,.43,1.6,c+"99",-.43);
    ellipse(x+1,y-1,.38,1.3,c+"99",.6);
  }
  if (i % 39 == 0) {
    box(x, y, 3, 2, pick(["#fffbd5", "#ffb862", "#fff4cc", "#dd99e0"]));
    box(x + 1, y - 1, 1, 2, "#fff6b2");
  }
}
function road(x, y, w, h) {
  R(4);
  R(3);
  oval(x, y, w, h, "#e5bd79");
}
for (let x = 0; x < W; x += 3) road(x, path(x), 10, 21 + R(4));
for (let x of [163, 320, 484])
  for (let y = 250; y < (x == 320 ? 680 : path(x) + 5); y += 3)
    road(x + Math.floor(6 * Math.sin(y / 40)), y, 15, 8);
road(320, 340, 78, 57);
road(1120, path(1120), 99, 73);
for (let y = 0; y < H; y++) {
  let x = river(y);
  for (let [w, c] of [
    [48, "#638d46"],
    [45, "#715342"],
    [42, "#a17851"],
    [39, "#ffeb9b"],
    [37, "#70dabc"],
    [33, "#42bdb6"],
    [25, "#369eb1"],
  ])
    box(x - w - R(2), y, 2 * w + R(3), 1, c);
}
const props = [],
  blocks = [],
  add = (x, y, w, h, draw) => {
    props.push({ x, y, draw });
    if (w) blocks.push({ x, y, w, h });
  };
