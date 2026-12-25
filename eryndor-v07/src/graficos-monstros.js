function tag(x, y, s, c = "white") {
  g.font = "bold 9px sans-serif";
  g.textAlign = "center";
  g.lineWidth = 2.6;
  g.strokeStyle = "#1c2930";
  g.strokeText(s, x, y);
  g.fillStyle = c;
  g.fillText(s, x, y);
}
function slime(e) {
  let b = e.boss,
    x = Math.round(e.x),
    y = Math.round(e.y),
    r = b ? 22 : 11,
    h = r + Math.sin(t * 5 + e.id) * 1.6;
  oval(x, y, r + 3, 4, shade);
  if (e.warn > 0) {
    g.beginPath();
    g.arc(x, y, b ? 56 : 29, 0, 7);
    g.fillStyle = "#db284373";
    g.fill();
    g.strokeStyle = "#ffdfb4";
    g.stroke();
  }
  const step=e.walking?Math.max(0,Math.sin(t*12+e.id)):0;
  const crouch= e.warn>0?Math.sin(Math.PI*e.warn/(b?.85:.48)):0;
  const spring=1+.12*step-.23*crouch;
  g.save();
  g.translate(x, y-step*4);
  g.scale(r/11/spring, h/11*spring);
  shape(
    "M-11 -6Q-10 -19 0 -21Q10 -19 11 -6C12 3 -12 3 -11 -6Z",
    e.flash > 0
      ? "white"
      : fade(
          -4,
          -20,
          6,
          21,
          b ? "#f6aeff" : "#b5fff9",
          b ? "#763ba4" : "#138dad",
        ),
    b ? "#482558" : "#164364",
    1.1,
  );
  ellipse(-4, -15, 3, 1.5, "#ffffffbe", -0.65);
  ellipse(0, -17, 1, 0.7, "white");
  for (let d of [-1, 1]) {
    ellipse(4 * d, -8, 1.25, 2.6, ink, d * 0.21);
    ellipse(4 * d, -9, 0.53, 0.68, "white");
    ellipse(6 * d, -5, 1.4, 0.8, "#fda8bd");
  }
  shape("M-2 -6Q0 -4 2 -6", null, ink, 0.8);
  if (b) {
    shape(
      "M-6 -18L-8 -25L-3 -22L0 -28L3 -22L8 -25L6 -18Z",
      "#ffc445",
      "#77334c",
      0.9,
    );
    shape("M0 -25L2 -22L0 -19L-2 -22Z", "#e13962", "#fff3b9", 0.5);
  }
  g.restore();
  tag(
    x,
    y - r * 2 - (b ? 24 : 18),
    b ? "Guardião • Nv. 5" : "Slime • Nv. " + (e.id + 1),
  );
  box(x - 15, y - 2 * r - (b ? 21 : 14), 30, 4, ink);
  box(x - 14, y - 2 * r - (b ? 20 : 13), (28 * e.hp) / e.life, 2, "#ff6860");
}
