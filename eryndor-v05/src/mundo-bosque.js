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
      tree(a, b, pick([0, 1, 0, 1, 2]));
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
