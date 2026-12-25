function hero(x, y, color, hair, walk, main) {
  let f = walk ? Math.sin(t * 14) * 2 : 0,
    breath = Math.sin(t * 2 + x) * 0.45,
    robe = ["#bf3e42", "#387e83", "#77467a", "#bb5a40"].includes(color);
  g.save();
  g.translate(x, y);
  g.lineJoin = "round";
  ellipse(1, 0, 12, 3.6, "#16283b60");
  ellipse(0, 0, 7, 2, "#1f213b80");
  for (let d of [-1, 1]) {
    g.save();
    g.scale(d, 1);
    g.translate(0, f * d);
    shape("M1 -10H5L6 -4L7 -1Q5 1 1 0Z", "#432c38", ink);
    shape("M1 -6L6 -7L6 -5L1 -4Z", "#b77549");
    g.restore();
  }
  g.translate(0, breath - Math.abs(f) * 0.75);
  if (main)
    shape("M-6 -18Q-12 -12 -14 -4L-7 -6L-3 -3L5 -5L7 -16Z", "#9e2538", ink);
  if (main && g === ctx) color = [color, "#bb7047", "#acbed7"][p.armor];
  if (robe) ellipse(0, -20, 10, 10, hair);
  shape(
    robe ? "M-6 -18L-9 -5Q0 -2 9 -5L6 -18Z" : "M-7 -17L-6 -6Q0 -4 6 -6L7 -17Z",
    fade(-4, -16, 10, 10, color, ink),
    ink,
  );
  shape("M-5 -16L0 -10L5 -16M0 -10V-5M-6 -7Q0 -5 6 -7", null, "#ffda85", 1);
  for (let d of [-1, 1]) {
    g.save();
    g.scale(d, 1);
    g.translate(0, -d * f * 0.8);
    ellipse(7, -12, 2.5, 4, ink);
    ellipse(7, -14, 2.6, 2.5, main ? "#aec8d6" : color);
    ellipse(7, -15, 2, 0.85, cream);
    ellipse(7, -9, 1.8, 1.8, "#fac085");
    g.restore();
  }
  if (main) {
    let blade = g === ctx ? p.blade : 0;
    g.save();
    g.translate(8, -9);
    g.rotate(0.56 + (g === ctx && cd > 0 ? 2.4 * cd : 0));
    g.scale(1 + blade * 0.21, 1 + blade * 0.18);
    shape(
      "M-1 3V-12L0 -17L2 -12V3Z",
      ["#dafbff", "#63ffff", "#ffdf53"][blade],
      ink,
    );
    shape("M0 -15L1 -12V-2H0Z", "#6b9cbf");
    shape("M-4 -3H4L4 -1H-4Z", cream, wood, 0.6);
    g.restore();
    shape(
      "M6 -18 Q-2 -14 -10 -18L-17 -14L-14 -13L-18 -10L-8 -13Q4 -12 6 -18",
      "#de3331",
      "#922434",
    );
    shape("M-13 -15L-8 -17L1 -15", null, "#ff9856");
  }
  g.translate(0, -25);
  ellipse(0, -1, 10.3, 10.5, ink);
  ellipse(0, 1, 9.2, 8.4, fade(0, -4, 0, 13, "#e9966c", "#ffe2b0"));
  for (let d of [-1, 1]) {
    ellipse(d * 6, 5, 1.7, 0.75, "#f69f80");
    ellipse(d * 4, 2.5, 1.7, 2.6, "#291e2c");
    ellipse(d * 4, 3.6, 1, 1.1, main ? "#309bc0" : "#ad6250");
    ellipse(d * 4 - 0.4, 1.4, 0.59, 0.7, "white");
  }
  shape("M-1 6Q0 6.7 1 6", null, "#a65347", 0.58);
  let h = fade(
    -3,
    -10,
    6,
    13,
    main ? "#fffef0" : hair,
    main ? "#84a4bf" : "#472841",
  );
  shape(
    robe
      ? "M-9 7Q-14 -11 0 -11Q13 -11 9 7L6 -2L4 0L1 -4L0 0L-5 -2L-7 0Z"
      : "M-9 5L-12 -3L-9 -3L-12 -7L-7 -7L-8 -11L-3 -10L1 -14L2 -11L9 -12L8 -8L13 -7L10 -4L11 0L8 5L7 -2L5 0L3 -4L0 0L-1 -3L-6 0L-5 -3Z",
    h,
    ink,
    0.8,
  );
  shape(
    "M-8 -5L-4 -8L-5 -5L0 -9L-1 -6L4 -8L1 -4L1 -6L-3 -4L-3 -6Z",
    "#fffde37a",
  );
  if (robe) {
    ellipse(-8, -7, 3, 3, cream);
    ellipse(-8, -7, 1.8, 1.8, color);
    shape("M-10 -5L-12 1L-8 -2Z", color);
  }
  g.restore();
}
const silver = "#cadbe4",
  blue = "#3175af";
$("face").width = $("face").height = 88;
g = $("face").getContext("2d");
g.scale(3.5, 3.5);
hero(12, 39, blue, silver, false, true);
g = ctx;
