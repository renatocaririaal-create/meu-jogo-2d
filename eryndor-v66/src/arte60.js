// O frio ganha uma batida grave curta. A labareda leva um sopro mais longo.
function impactSound60(ice){
  playAction(7,ice?.7:1.3,.48);
  playAction(ice?1:6,ice?.68:.89,ice?.74:.46);
}
function iceKing60(q,open,slam){
  const frost="#baffff",mid="#62c5f1";
  shape("M-33 1L-25 -42L0 -54L25 -42L33 1L17 -4L10 2L0 -3L-12 2L-18 -4Z",fade(0,-50,0,52,"#305d98","#1b2047"),ink,2);
  for(const s of [-1,1]){
    g.save();g.scale(s,1);
    shape("M5 -23L23 -33L15 -18L10 -7L12 -17L5 -6Z","#416aa1");
    g.translate(24+7*q,-18-22*q+slam*5);
    g.rotate(-.14-q*.48);
    shape("M-9 -14L6 -26L13 -9L8 1L-5 -1Z","#347bb6",ink,2);
    shape("M-8 -14L6 -26L3 -13L11 -9L-4 -7Z",mid);
    shape("M-8 -14L6 -26L3 -13Z",frost);
    shape("M-6 -3H8L10 5L3 12L-7 6Z","#256197",ink,1.6);
    for(let i=0;i<3;i++)box(-6+i*5,-2,4,7-i,mid);
    shape("M-6 -4L1 -1L9 -5",null,frost,1.3);
    g.restore();
  }
  shape("M-20 -36L0 -28L20 -36L16 -15L0 -5L-16 -15Z",fade(0,-29,0,21,"#2786b4","#182d58"),"#ade6ff",1.3);
  shape("M-14 -24L0 -16L14 -24L0 -11Z",mid);
  shape("M0 -27L6 -19L0 -9L-6 -19Z",open?"#68ffc3":"#0a3d73",frost);
  g.save();g.rotate(open?-.17:0);
  shape("M-18 -49L0 -57L18 -49L13 -30L5 -26L0 -20L-5 -26L-13 -30Z","#101d3c",ink,2);
  for(const s of [-1,1]){
    g.save();g.scale(s,1);
    shape("M16 -44L14 -29L6 -22L9 -32Z",mid);
    shape("M2 -35L11 -38L8 -33L4 -33Z",open?"#487998":frost);
    g.restore();
  }
  // A coroa não toca a barra durante o preparo.
  g.translate(0,-q*3);
  shape("M-19 -43L-25 -64L-14 -55L-11 -68L-6 -58L0 -76L7 -58L12 -67L14 -55L25 -64L19 -43L0 -38Z","#378ccc",ink,2);
  shape("M-21 -58L-10 -51L0 -43L19 -51L17 -45L0 -39L-17 -45Z",mid);
  shape("M-8 -54L0 -73L8 -54L0 -42Z",frost);
  shape("M0 -73L8 -54L0 -42Z",mid);
  shape("M0 -62L4 -54L0 -48L-4 -54Z","#fff");
  g.restore();
}
function sunAsp60(q,open,slam){
  // É a posição de cada vértebra que propaga a curva desde a ponta da cauda.
  const sun="#ffdc6e",ember="#d65127",red="#802337";
  const sway=Math.sin(t*3)*(6-4*q);
  for(let i=22;i>=0;i--){
    const u=i/22, phase=u*6+t*2;
    const x=(1-u)*sway+25*Math.sin(phase)*Math.sin(Math.PI*u)+u*28;
    const y=-6-u*10+6*Math.sin(u*4)-u*u*(5+5*Math.sin(phase)+q*7);
    const r=11-u*8;
    ellipse(x,y,r+1,r*.7+1,ink);
    ellipse(x,y,r,r*.7,i%3?ember:red);
    ellipse(x,y-r*.3,r*.61,r*.24,sun);
  }
  g.translate(sway,-6*q+slam*3);
  shape("M-11 -5Q-28 -24 -2 -49Q18 -36 8 -27Q2 -16 11 -5Z",fade(-14,-18,23,0,red,"#fa8c2b"),ink,2);
  for(let i=0;i<3;i++)shape("M-9 "+(-6-i*5)+"l9 2 6 -2",null,sun,1.6);
  g.save();g.rotate(open?.25:Math.sin(t*3)*.08);
  for(const s of [-1,1]){
    g.save();g.scale(s,1);g.rotate(q*.18);
    shape("M3 -54Q19 -66 34 -63L30 -50L36 -52L28 -34L31 -35L8 -13L3 -25Z",fade(0,-60,0,43,red,ember),ink,2);
    shape("M12 -51L31 -60L23 -49L13 -43L26 -45L12 -30L22 -33L8 -20Z",sun);
    ellipse(22,-52,4,4,red);ellipse(22,-52,2,2,"#fff6ac");
    g.restore();
  }
  shape("M0 -65L17 -46L13 -32L0 -22L-13 -32L-17 -46Z",red,ink,2);
  shape("M0 -68L8 -49L0 -43L-8 -49Z",sun,ink);
  shape("M0 -62L4 -50L0 -47Z","#ff7722");
  shape("M-10 -31L0 -36L10 -31L0 -23Z","#f28739");
  for(const s of [-1,1]){
    ellipse(s*7,-39,4,open?.8:3.4,sun,s*-.28);
    if(!open)ellipse(s*7,-39,1,2.5,ink);
    if(q>.28){
      g.save();g.scale(s,1);
      shape("M7 -29L5 -17L3 -27Z","#fff6cc",ink);
      g.restore();
    }
  }
  if(!open){
    g.translate(0,-24);g.rotate(.19*Math.sin(t*12));
    g.scale(1,.76+.24*Math.sin(t*15));
    shape("M0 0V8L-4 13M0 8L3 12",null,"#ff8a7e",2);
  }
  g.restore();
}
