function hero(x, y, color, hair, walk, main, look = main ? p.profile : null) {
  const skin = skinTones[look?.skin || 0];
  const locks = hairTones[look?.hair || 0];
  const cloak = clothTones[look?.cape || 0];
  let f = walk ? Math.sin(t * 14) * 2 : 0,
    breath = Math.sin(t * 2 + x) * 0.45,
    robe = ["#bf3e42", "#387e83", "#77467a", "#bb5a40"].includes(color);
  if(main&&g===ctx)worldTrail();
  g.save();
  g.translate(x, y);
  if(main&&g===ctx&&foxActive()&&!crossing)drawFox();
  const pose=main?bladePose():null;
  if(pose)g.translate(3*pose.force*Math.cos(swing.angle),2*pose.force*Math.sin(swing.angle));
  g.lineJoin = "round";
  ellipse(1, 0, 12, 3.6, "#16283b60");
  ellipse(0, 0, 7, 2, "#1f213b80");
  for (let d of [-1, 1]) {
    g.save();
    g.scale(d, 1);
    g.translate(pose?pose.force*3*d*Math.cos(swing.angle):0, f * d+(pose?pose.force*d*1.6:0));
    shape("M1 -10H5L6 -4L7 -1Q5 1 1 0Z", "#432c38", ink);
    shape("M1 -6L6 -7L6 -5L1 -4Z", "#b77549");
    g.restore();
  }
  if(pose){
    g.translate(0,pose.force*(pose.thrust?2:1));
    g.rotate(pose.force*Math.cos(swing.angle)*(pose.thrust?.16:.095));
  }
  if(look?.cut===2){
    for(const side of [-1,1]){
      g.save();
      g.scale(side,1);
      shape("M6 -32Q17 -37 14 -23Q13 -18 16 -15Q6 -16 8 -28Z",fade(8,-32,3,15,locks[1],locks[2]),ink);
      ellipse(9,-31,2,2,cream);
      g.restore();
    }
  }
  g.translate(0, breath - Math.abs(f) * 0.75);
  if(main){
    const drift=Math.sin(t*4)*1.3-(walk?4:0);
    shape(`M-6 -18Q-12 -12 ${-14+drift} -4L-7 -6L-3 -3L5 -5L7 -16Z`, cloak[2], ink);
    shape(`M-7 -15L${-12+drift} -6L-6 -8`,null,"#ffc36c",.8);
  }
  if (main) color = [color, "#bb7047", "#acbed7"][p.armor];
  if(color==="#387e83"){
    g.save();g.translate(-11,-11);g.rotate(-.12+.08*Math.sin(t*3));
    shape("M0 10V-14",null,ink,2.9);shape("M0 10V-14",null,"#ffcf77",1.5);
    glow(0,-16,9,"#73fffbb0");
    shape("M3 -21Q-6 -15 3 -13Q-5 -9 -5 -17Q-4 -22 3 -21Z","#ffe4a0",ink,.7);
    ellipse(1,-16,1.7,1.7,"#9cffff");g.restore();
  }
  if (robe) ellipse(0, -20, 10, 10, hair);
  shape(
    robe ? "M-6 -18L-9 -5Q0 -2 9 -5L6 -18Z" : "M-7 -17L-6 -6Q0 -4 6 -6L7 -17Z",
    fade(-4, -16, 10, 10, color, ink),
    ink,
  );
  shape("M-5 -16L0 -10L5 -16M0 -10V-5M-6 -7Q0 -5 6 -7", null, "#ffda85", 1);
  if(main)forgeArmor(p.armor);
  for (let d of [-1, 1]) {
    g.save();
    g.scale(d, 1);
    if(pose&&d===(Math.cos(pose.a)<0?-1:1)){g.restore();continue}
    g.translate(0, -d * f * 0.8);
    ellipse(7, -12, 2.5, 4, ink);
    ellipse(7, -14, 2.6, 2.5, main ? "#aec8d6" : color);
    ellipse(7, -15, 2, 0.85, cream);
    if(main&&p.armor)forgeShoulder(p.armor);
    ellipse(7, -9, 1.8, 1.8, skin[2]);
    g.restore();
  }
  if (main) {
    if(!pose&&p.art){
      g.save();g.translate(9,-10);g.rotate(.45);
      if(p.art===1){
        for(const d of [0,-16])shape("M"+d+" 2l-2 -9 2 -5 2 5Z","#b8faff",ink,1);
      }else if(p.art===2){
        shape("M0 -13Q13 0 0 11",null,ink,3.5);
        shape("M0 -13Q13 0 0 11",null,"#ffc363",2);
        shape("M0 -13V11",null,cream,.8);
      }else{
        shape("M0 9V-15",null,ink,4);shape("M0 9V-15",null,"#eeb576",2);
        shape("M0 -21L4 -15L0 -10L-4 -15Z","#96ffff","#674c96",1.2);
      }
      g.restore();
    }else if(!pose){
      g.save();
      g.translate(8,-9);
      g.rotate(-.90+.09*Math.sin(t*3)+(walk?.17*Math.sin(t*14):0));
      forgeSword(p.blade,18+2*p.blade);
      ellipse(0,0,2,2,skin[2]);
    g.restore();}
    g.save();
    g.translate(4,-17);g.rotate(.1*Math.sin(t*4)+(walk?.19:0));g.translate(-4,17);
    shape(
      "M6 -18 Q-2 -14 -10 -18L-17 -14L-14 -13L-18 -10L-8 -13Q4 -12 6 -18",
      cloak[1],
      cloak[2],
    );
    shape("M-13 -15L-8 -17L1 -15", null, cloak[3]);g.restore();
  }
  g.translate(0, -25);
  ellipse(0, -1, 10.3, 10.5, ink);
  ellipse(0, 1, 9.2, 8.4, fade(0, -4, 0, 13, skin[1], skin[2]));
  for (let d of [-1, 1]) {
    ellipse(d * 6, 5, 1.7, 0.75, skin[3]);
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
    main ? locks[1] : hair,
    main ? locks[2] : "#472841",
  );
  shape(
    robe || look?.cut===1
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
  if(main&&p.ridge?.crown){
    shape("M-8 -13L-10 -21L-4 -17L0 -24L4 -17L10 -21L8 -13Z","#ffca51",ink,1);
    ellipse(0,-16,2.1,2.4,"#dc4145");
  }
  if(g===ctx && Math.sin(t*1.7+x*3)>.996){
    for(const d of [-4,4]){
      ellipse(d,2.5,2,2.9,skin[2]);
      shape(`M${d-2} 3q2 1 4 0`,null,ink,.9);
    }
  }
  if (color === "#387e83") {
    shape("M-9 -2Q-16 2 -12 13L-6 7Z",hair,ink);
    shape("M-6 -10Q-1 -9 -4 -5Q-9 -5 -6 -10Z","#fff9c4");
  } else if (color === "#426996" || color === "#434354") {
    shape("M-10 -5Q-8 -16 5 -12L10 -6L13 -4H-11Z",color,ink);
    shape("M-9 -6H9L11 -4H-10Z","#eeba64");
  } else if (color === "#bf3e42") {
    shape("M-6 -9L-8 -14L-3 -11L0 -16L3 -11L8 -14L6 -9Z","#ffcd61",ink,.7);
    ellipse(0,-12,1.2,1.6,"#67f7ed");
  }
  if(color==="#24705a"){
    shape("M-13 -3L-6 -13L5 -16L14 -3L6 -6L0 -9L-6 -5Z","#226855",ink);
    shape("M2 -9Q8 -22 13 -19L8 -11Z","#ffb454",ink);
  }
  if(color==="#77467a"){
    shape("M-10 -6Q-4 -18 8 -15L12 -11L6 -12L10 -5Z","#5b3666",ink);
    shape("M-15 -5Q-5 -10 12 -6L16 -3Q4 -6 -15 -3Z","#9b5180",ink);
    shape("M5 -8L8 -11L11 -8L8 -5Z","#8effdd","#ffc567");
  }
  if(color==="#bb5a40"){
    shape("M-10 -4Q-12 -13 1 -13Q10 -13 10 -5Q2 -9 -10 -4Z","#973542",ink);
    shape("M-15 -4Q-6 -9 14 -6Q6 -2 -15 -4Z","#e45746",ink);
    shape("M5 -8Q6 -16 13 -16L11 -11Z","#fff0be",wood,.65);
    for(let d of [-4,4]){ellipse(d,3,3,2.9,"#ffd27630");g.beginPath();g.arc(d,3,3,0,7);g.strokeStyle=wood;g.lineWidth=.7;g.stroke()}
    shape("M-1 3H1",null,wood,.8);
  }
  if(color==="#426996"){
    for(let a of [-4,4]){
      ellipse(a,-6,4,3.6,ink);ellipse(a,-6,3,2.6,"#ffba59");ellipse(a,-6,2.2,2,"#307989");ellipse(a-.6,-7,1,.6,"#e2ffff");
    }
    shape("M-4 10H4L6 20H-6Z","#985740",ink,.6);
    shape("M-3 13H3V17H-3Z","#da8c4a",wood,.6);
  }
  if(color==="#387e83"){
    for(let i=0;i<5;i++)ellipse(-9+Math.cos(i*1.257)*3,-6+Math.sin(i*1.257)*3,2.4,1.7,"#fff6d9",i*1.257);
    ellipse(-9,-6,2,2,"#f69b39");
  }
  if (robe && color!=="#387e83" && color!=="#77467a") {
    ellipse(-8, -7, 3, 3, cream);
    ellipse(-8, -7, 1.8, 1.8, color);
    shape("M-10 -5L-12 1L-8 -2Z", color);
  }
  g.restore();
  if(pose){g.save();g.translate(x,y);swingArm(pose,skin);g.restore()}
  if(main&&g===ctx){drawHits();combatEffects()}
}
const silver = "#cadbe4",
  blue = "#3175af";
g = ctx;
