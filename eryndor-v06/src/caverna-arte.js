// Caverna de cristal. A camada estática é criada apenas na primeira visita.
function caveFloor() {
  if (!caveFloor.layer) {
    const layer = document.createElement("canvas");
    layer.width = 1900;
    layer.height = 1080;
    const c = layer.getContext("2d");
    c.scale(2, 2);
    let state = 927;
    const rng = () => (state = (state * 16807) % 2147483647) / 2147483647;
    const poly = (color, ...v) => {
      c.beginPath();
      c.moveTo(v[0], v[1]);
      for (let i = 2; i < v.length; i += 2) c.lineTo(v[i], v[i + 1]);
      c.closePath();
      c.fillStyle = color;
      c.fill();
    };
    function disk(x, y, w, h, color) {
      c.fillStyle = color;
      c.beginPath();
      c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
      c.fill();
    }
    function bloom(x, y, r, color) {
      const light = c.createRadialGradient(x, y, 0, x, y, r);
      light.addColorStop(0, color);
      light.addColorStop(1, "#143d5900");
      c.fillStyle = light;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    }
    function rock(x, y, w, h) {
      c.save();
      c.translate(x, y);
      c.scale(w, h);
      const peak = rng() - 0.65;
      disk(0, 0, 1.3, 0.3, "#0b0a205e");
      poly(
        "#191a38",
        -1,
        0,
        -0.8,
        -0.65,
        peak,
        -1,
        0.74,
        -0.72,
        1,
        0,
        0.5,
        0.15,
      );
      poly("#343758", -1, 0, -0.8, -0.65, peak, -1, -0.2, -0.45);
      poly("#495479", -0.8, -0.65, peak, -1, 0.74, -0.72, -0.2, -0.45);
      poly("#262843", -0.2, -0.45, 0.74, -0.72, 0.5, 0.15);
      poly("#6988a1", -0.8, -0.65, peak, -1, 0.74, -0.72, peak, -0.91);
      c.restore();
    }
    function crystal(x, y, h, violet) {
      c.save();
      c.translate(x, y);
      bloom(0, -h * 0.48, h * 1.5, violet ? "#9e5ae1a8" : "#39ceeff0");
      disk(0, 1, h * 0.62, h * 0.14, "#17132c88");
      for (const a of [-0.72, 0.57, 0.12]) {
        c.save();
        c.rotate(a);
        const k = h * (1 - Math.abs(a) * 0.58);
        c.scale(k, k);
        poly(
          violet ? "#8052dc" : "#0c9bcc",
          -0.16,
          -0.05,
          -0.19,
          -0.77,
          0,
          -1,
          0.18,
          -0.78,
          0.16,
          -0.1,
          0,
          0.04,
        );
        poly(
          violet ? "#c492ff" : "#4cf0e9",
          -0.18,
          -0.77,
          0,
          -1,
          0.02,
          -0.15,
          -0.16,
          -0.05,
        );
        poly(
          violet ? "#5c388b" : "#3156a2",
          0.18,
          -0.78,
          0.16,
          -0.1,
          0.02,
          -0.15,
          0.04,
          -0.69,
        );
        poly("#dafff9", 0, -1, 0.18, -0.78, 0.04, -0.69, -0.19, -0.77);
        poly("#ffffffa8", -0.19, -0.77, -0.14, -0.75, -0.16, -0.05);
        c.restore();
      }
      c.restore();
    }
    function pillar(x, y, h) {
      c.save();
      c.translate(x, y);
      disk(6, 0, 26, 7, "#12112687");
      for (let i = 0; i < h; i++) {
        let w = i === 0 || i === h - 1 ? 17 : 12;
        let dy = -i * 13;
        c.fillStyle = "#454561";
        c.fillRect(-w, dy - 13, w * 2, 13);
        c.fillStyle = "#787a93";
        c.fillRect(-w, dy - 13, w * 2, 2);
        c.fillStyle = "#282c47";
        c.fillRect(w - 7, dy - 11, 7, 11);
        c.fillStyle = "#a5acc8";
        c.fillRect(-w + 1, dy - 11, 2, 10);
        c.fillStyle = "#18172d";
        c.fillRect(-w, dy - 1, w * 2, 1);
      }
      poly("#ffcc87", -5, -25, 0, -34, 5, -25, 0, -16);
      poly("#286686", -3, -25, 0, -31, 3, -25, 0, -19);
      c.restore();
    }
    c.fillStyle = "#101327";
    c.fillRect(0, 0, 950, 540);
    for (let y = 20; y <= 540; y += 39)
      for (let x = 0; x < 990; x += 40)
        rock(x + rng() * 20, y, 27 + rng() * 23, 40 + rng() * 47);
    c.fillStyle = "#1e233b";
    c.fillRect(41, 148, 868, 268);
    for (let y = 161; y <= 410; y += 17) {
      for (let x = 30 + rng() * 17; x < 908;) {
        const w = 22 + rng() * 25;
        c.fillStyle = ["#3f435e", "#474661", "#424562", "#464960"][
          Math.floor(rng() * 4)
        ];
        c.beginPath();
        c.roundRect(x, y, w - 1, 16, 3);
        c.fill();
        c.fillStyle = "#d6d2ff18";
        c.fillRect(x + 3, y, w - 7, 1);
        x += w;
      }
    }
    const route = (x) => 287 + 26 * Math.sin((x - 85) / 89);
    for (let x = 68; x < 795; x += 14) bloom(x, route(x), 79, "#ba8d6925");
    for (let i = 0; i < 1950; i++) {
      const x = 64 + rng() * 719;
      const y = route(x) + (rng() - 0.5) * 90;
      disk(
        x,
        y,
        rng() * 3.7,
        0.3 + rng(),
        rng() < 0.5 ? "#ebd8b428" : "#30224047",
      );
    }
    for (let x = 109; x < 688; x += 18) {
      const y = route(x);
      disk(x, y, 2.7, 1.4, "#f6d598a0");
      for (let d of [-1, 1]) disk(x, y + 34 * d, 2, 0.9, "#d9b28c88");
    }
    c.save();
    c.translate(785, 290);
    c.scale(1, 0.82);
    disk(0, 0, 108, 108, "#333753");
    for (let i = 0; i < 24; i++) {
      c.rotate(Math.PI / 12);
      poly(
        i % 2 ? "#555671" : "#454767",
        -13,
        -104,
        13,
        -104,
        10,
        -79,
        -10,
        -79,
      );
      poly("#a597be", 0, -100, 4, -92, 0, -84, -4, -92);
      if (i % 3 === 0) poly("#dcac79", -6, -51, 0, -78, 6, -51, 0, -34);
    }
    for (const r of [35, 49, 51, 77, 79, 105]) {
      c.beginPath();
      c.arc(0, 0, r, 0, 2 * Math.PI);
      c.strokeStyle = r > 75 ? "#d9a880" : "#a580df";
      c.lineWidth = 1.15;
      c.stroke();
    }
    bloom(0, 0, 90, "#aa4fd154");
    c.restore();
    for (let x = 0; x < 957; x += 22) {
      rock(x, 158 + rng() * 13, 21 + rng() * 22, 38 + rng() * 56);
      rock(x, 435 + rng() * 8, 16 + rng() * 17, 16 + rng() * 17);
    }
    for (let y = 186; y < 405; y += 24) {
      rock(21, y, 28 + rng() * 9, 47);
      rock(924, y, 27 + rng() * 10, 40);
    }
    for (let i = 0; i < 500; i++) {
      const x = 60 + rng() * 830,
        y = rng() < 0.5 ? 164 + rng() * 41 : 373 + rng() * 29;
      rock(x, y, 1 + rng() * 5, 1 + rng() * 3);
    }
    for (const [x, h] of [
      [148, 4],
      [321, 6],
      [380, 4],
      [553, 5],
      [679, 7],
      [870, 7],
    ]) {
      pillar(x, 177, h);
      pillar(x + 6, 417, 2);
    }
    for (const [x, y, h] of [
      [44, 203, 46],
      [119, 167, 27],
      [246, 183, 56],
      [412, 168, 34],
      [526, 180, 49],
      [715, 179, 42],
      [828, 167, 29],
      [908, 235, 48],
      [913, 351, 36],
      [128, 414, 26],
      [310, 409, 23],
      [460, 421, 33],
      [619, 412, 26],
      [815, 413, 22],
    ]) {
      crystal(x, y, h, x > 640);
      for (let j = 0; j < 5; j++)
        rock(x + rng() * 32 - 15, y + 3, 4 + rng() * 6, 4 + rng() * 5);
    }
    caveFloor.layer = layer;
  }
  g.save();
  g.drawImage(caveFloor.layer, 0, 0, 950, 540);
  furnishing(5,false,130,108,92);
  furnishing(5,true,560,104,94);
  glow(626,164,30+2*Math.sin(t*7),"#ffb54387");
  for (const [x, y] of [
    [44, 178],
    [246, 157],
    [412, 145],
    [526, 153],
    [715, 161],
    [908, 208],
    [913, 335],
    [310, 402],
    [619, 397],
    [815, 399],
    [785, 290],
  ]) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 + x);
    glow(
      x,
      y,
      44 + pulse * 29,
      x > 640 ? "#d576ff52" : "#51ede94d",
      "#34347100",
    );
  }
  for (let i = 0; i < 80; i++) {
    const x = 54 + ((i * 139) % 843) + Math.sin(t + i) * 5,
      y = 408 - ((i * 83 + t * 9) % 237);
    g.globalAlpha = 0.45 + 0.36 * Math.sin(i + t * 2);
    ellipse(x, y, 1, 0.9, x > 640 ? "#efcfff" : "#aafff9");
  }
  g.restore();
  caveGate(85, 290);
}

function caveGate(x = 1200, y = 350) {
  g.save();
  g.translate(x, y);
  ellipse(0, 0, 34, 7, "#16162a88");
  shape("M-27 0V-34L-17 -51L0 -61L17 -51L27 -34V0Z", "#343452", "#171733", 2);
  shape(
    "M-19 0V-32L-11 -44L0 -50L11 -44L19 -32V0Z",
    fade(0, -49, 0, 52, "#241b58", "#37ddeb"),
    "#8bfefa",
    1.4,
  );
  for (let side of [-1, 1]) {
    g.save();
    g.scale(side, 1);
    for (let i = 0; i < 4; i++) {
      box(21, -9 * i - 9, 8, 8, "#676788");
      box(21, -9 * i - 9, 8, 1, "#a2abd2");
    }
    shape("M19 -1L28 -21L33 -15L28 1Z", "#40dce4", "#212960");
    shape("M28 -21L33 -15L28 1Z", "#3d70c9");
    shape("M18 -34L26 -36L15 -53L8 -46Z", "#9195b7", "#202743");
    g.restore();
  }
  shape("M-8 -53L0 -65L8 -53L0 -41Z", "#60fdfa", "#233365", 1.4);
  shape("M0 -65L8 -53L0 -41Z", "#3d93de");
  glow(0, -53, 19 + 3 * Math.sin(t * 2), "#83fcffe0", "#44bbff00");
  glow(0, -8, 32, "#5ae8ff8c", "#61f6ff00");
  for (let i = 0; i < 10; i++)
    ellipse(
      Math.sin(i * 7 + t) * 13,
      -(t * 11 + i * 13) % 35,
      1,
      1.25,
      "#ddfff7",
    );
  g.restore();
}
