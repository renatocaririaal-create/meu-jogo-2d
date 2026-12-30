// A formação e o movimento não mudam. A ordem de desenho preserva os alvos.
function travelerDepth63(h,wood){
  let depth=companionDepth(h);
  for(const e of wood){
    if(Math.abs(e.x-h.x)<42&&Math.abs(e.y-h.y)<53)
      depth=Math.min(depth,e.y-.1);
  }
  return depth;
}
function coversFight63(h,wood){
  return wood.some(e=>Math.abs(e.x-h.x)<94&&h.y>e.y-(e.jump||0)-60&&h.y<e.y+100);
}
function drawCompany(sprites){
  const list=sprites||[],z=p.vale.zone;
  if(!territories[z])return;
  if([0,6,8].includes(z))wildlife(z);
  const siege=p.company.fronts.find(f=>f.zone===z)?.siege;
  if(siege){
    const a=refuge(z);
    tag(a.x,a.y-76,"Muralha · "+Math.ceil(siege.wall)+"%","#ffdf92");
    box(a.x-28,a.y-73,56,5,ink);box(a.x-27,a.y-72,54*siege.wall/100,3,siege.wall>35?"#ffd26a":"#ff7861");
  }
  const job=p.expedition.job,prey=localBeasts();
  const labels=[];
  if(job&&job.count<huntsBoard[job.id].goal){
    const target=prey.filter(w=>qualifies(w,job.id)).sort((a,b)=>dist(a,p)-dist(b,p))[0];
    if(target&&dist(target,p)>85){
      g.save();g.translate(p.x,p.y-12);g.rotate(Math.atan2(target.y-p.y,target.x-p.x));
      g.translate(52+Math.sin(t*4)*2,0);
      shape("M-5 -6L6 0L-5 6L-2 0Z","#ffdc68","#614320",1.2);g.restore();
    }
  }
  for(const w of prey){
    if(w.invader){
      ellipse(w.x,w.y,22,9,"#ec362aad");
      ellipse(w.x,w.y,18,6,"#53152ab0");
    }
    if(roadBandit65(w))roadMark65(w);
    else if(z===6&&w.kind<0)drawPineMark59(w);
    else if(oakOrc(w))drawHammerMark(w);
    else if(w.warn>0){
      ellipse(w.mark.x,w.mark.y,27,27,"#da254455");
      ellipse(w.mark.x,w.mark.y,27*(1-w.warn/.68),27*(1-w.warn/.68),"#ff634b66");
    }
    list.push({y:w.y,draw(){

      if(!(w.pineOpen>0)&&!(w.open65>0)&&job&&job.count<huntsBoard[job.id].goal&&qualifies(w,job.id))
        tag(w.x,w.y-(w.kind===4?71:w.kind<0?42:60)-2*Math.sin(t*4),"◆","#ffcf52");
      if(roadBandit65(w))return bandit65(w);
      if(z===6&&w.kind<0)return drawPineWolf59(w);
      if(oakOrc(w))return drawOakOrc(w);
      if(hookGoblin(w))return drawHookGoblin(w);
      if(w.kind>=0){ridgeMonster({...w,id:w.kind,wind:0,phase:1});return}
    const k=w.warn>0?Math.max(0,1-w.warn/.24):0;
      g.save();g.translate(w.x+(k?(w.mark.x-w.x)*k:0),w.y+(k?(w.mark.y-w.y)*k:0)-12*Math.sin(k*Math.PI));
      if(z===9){g.scale(1.22,1.22);glow(0,-16,29,"#8c59ff91")}
      drawCaveWolf(w);box(-15,-34,30,3,ink);box(-14,-33,28*w.hp/w.life,1.6,"#ff7069");g.restore();
    }});
  }
  const wood=z===0?enemies.filter(e=>live(e)&&(!e.boss||p.q===2)):z===8||z===9?valeFoes:[];
  for(const h of p.company.heroes)if(h.zone===z)list.push({y:travelerDepth63(h,wood),draw(){
    const view=g.getTransform(),sx=h.x*view.a+view.e,sy=h.y*view.d+view.f;
    if(sx< -65*res||sx>C.width+65*res||sy< -65*res||sy>C.height+65*res)return;
    if(enlisted(h)){
      ellipse(h.x,h.y,15,5,"#67ffd680");
      if(h.pulse>p.company.clock)glow(h.x,h.y-15,30,["#70ffaece","#ffe68ece","#7bbcffce"][h.i%3]);
      if(h.shield>p.company.clock)ellipse(h.x,h.y-17,18,22,"#609cff61");
    }
    hero(h.x,h.y,hunters[h.i][5],hunters[h.i][6],h.walking,false);
    if(h.cut>0){
      g.save();g.translate(h.x,h.y-11);g.rotate(h.angle+(h.cut-.155)*4);
      shape("M5 -1L28 -3L35 0L28 3L5 1Z","#cdfeff",ink);
      box(9,-6,3,12,"#ffcd54");g.restore();
    }
    if(z===0&&Math.abs(h.x-625)<62&&Math.abs(h.y-345)<32)return;
    if(coversFight63(h,wood))return;
    if(z===0&&p.x>670&&dist(h,p)<76&&enemies.some(e=>live(e)&&dist(e,p)<115))return;
    if(z===0&&p.x<700&&enlisted(h)&&dist(h,p)<120)return;
    // Preserve a silhueta do jogador e os avisos dos inimigos próximos.
    if(Math.abs(h.x-p.x)<52&&Math.abs(h.y-p.y-28)<34)return;
    if(z===4&&valeFoes.some(e=>e.wind>0&&dist(e,h)<100))return;
    if(labels.some(a=>Math.abs(a.x-h.x)<109&&Math.abs(a.y-h.y)<23))return;
    if((z===8||z===9)&&valeFoes.some(e=>Math.abs(e.x-h.x)<80&&Math.abs(e.y-h.y)<42))return;
    labels.push(h);
    const teamed=enlisted(h)||h.plan.startsWith("Em dupla");
    const activity=h.life?.actions[0];
    tag(h.x,h.y-48,(teamed?"◆ ":"")+h.name+(activity&&!h.walking?" · "+(activity==="visita"?"Conversa":lifeLabels[activity]):h.rest>0?" · "+(h.walking?"recuo":"repouso"):" · Nv. "+scoutLevel(h.i)),banners[h.league]?.[1]||(teamed?"#ffe38a":cream));
    box(h.x-12,h.y-44,24,3,ink);box(h.x-12,h.y-44,24*h.hp/100,2,"#5de5b5");
  }});
  if(!sprites)list.sort((a,b)=>a.y-b.y).forEach(o=>o.draw());
}
// Vida silvestre nos arredores das rotas.
function wildlife(z){
  const fish=z===8?897:z===6?550:620;
  const y=z===8?365:z===6?184:451;
  for(let j=0;j<5;j++){
    const a=.8*t+j*2;
    g.save();g.translate(fish+25*Math.sin(a),y+Math.cos(a*.7)*(z===6?7:44));
    g.scale(Math.cos(a)>0?1:-1,1);g.globalAlpha=.64;
    ellipse(0,0,6,2.4,"#265571");ellipse(2,-.6,3,.8,"#a9eddd");
    shape("M-4 0L-9 -3L-9 3Z","#27627b");g.restore();
  }
  const x=z===0?464:z===8?575:398,b=z===0?362:z===8?474:449;
  for(let j=0;j<3;j++){
    const u=(t*.056+j*.32)%1,flap=4*Math.sin(t*11+j);
    g.save();g.translate(x-319+u*638,b-85+22*Math.sin(7*u+j));
    shape(`M-8 ${flap}Q-2 -2 0 1Q3 -3 8 ${flap}`,null,"#304650",1.5);g.restore();
  }
  const rabbitX=x-75+Math.sin(t*.43)*31;
  const flee=clamp(1-Math.hypot(p.x-rabbitX,p.y-b)/115,0,1);
  g.save();g.translate(rabbitX-48*flee,b+18+24*flee);
  ellipse(0,0,8,2,shade);g.scale(Math.cos(.43*t)<0||flee>0?-1:1,1);
  g.translate(0,-Math.abs(Math.sin(t*6))*3);
  ellipse(-6,-5,3,3,cream);ellipse(0,-5,6,5,"#a57555");
  for(const s of [-1,1])ellipse(5+s*2,-14,1.6,5,"#c59467",s*.25);
  ellipse(5,-8,4.5,4,cream);ellipse(7,-9,1.1,1.1,ink);g.restore();
}
