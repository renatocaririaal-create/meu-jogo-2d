const $ = (id) => document.getElementById(id),
  C = $("map"),
  ctx = C.getContext("2d"),
  W = 1300,
  H = 680,
  ground = document.createElement("canvas");
ground.width = W * 3;
ground.height = H * 3;
let g = ground.getContext("2d", { willReadFrequently: true }),
  seed = 387,
  rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
  R = (n) => Math.floor(rand() * n),
  pick = (a) => a[R(a.length)],
  clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  t = 0;
function box(x, y, w, h, c) {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), w, h);
}
function oval(x, y, w, h, c) {
  for (let j = -h; j <= h; j++) {
    let i = Math.round(w * Math.sqrt(1 - (j * j) / (h * h)));
    box(x - i, y + j, 2 * i + 1, 1, c);
  }
}
function line(x, y, a, b, w, c) {
  let n = Math.ceil(Math.hypot(a - x, b - y));
  for (let i = 0; i <= n; i++)
    box(x + ((a - x) * i) / n, y + ((b - y) * i) / n, w, w, c);
}
