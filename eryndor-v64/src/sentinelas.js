// Duas espécies compartilhadas entre as masmorras do vale e Bruma.
// O ponto marcado permanece fixo, mesmo que o jogador mude de direção.
function sentinelStep(e,dt){
  if(regroup60(e,dt))return;
  const bat=e.id===0,field=p.vale.zone===4,d=dist(p,e);
  // A estrada diante das casas permanece segura até o jogador sair em caçada.
  if(field)e.engaged=dist(e.home,p)<137&&(p.y>416||e.engaged&&p.y>402);
  const awake=field?e.engaged:d<226;
  e.wait-=dt;
  if(e.wind>0){
    e.wind-=dt;
    if(bat){
      const u=clamp(1-e.wind/e.delay,0,1),k=Math.max(0,(u-.58)/.42);
      e.x=e.startX+(e.tx-e.startX)*k*k;
      e.y=e.startY+(e.ty-e.startY)*k*k;
    }
    if(e.wind>0)return;
    if(sheltered60()){
      e.impact=t;e.wait=1.08;e.openUntil=0;e.restUntil=t+.38;
      return;
    }
    const miss=dashTime>0||dist(p,{x:e.tx,y:e.ty})>=e.radius;
    e.impact=t;e.wait=miss?1.6:1.08;
    e.restUntil=t+(miss?1.04:.38);
    e.openUntil=miss?e.restUntil:0;
    if(!miss){
      const base=field?Math.max(4,Math.round(max()*(bat?.13:.19))-3*p.armor):
        Math.max(2,(bat?10:15)-3*p.armor-(p.vale.route===2?4:0));
      p.hp-=incoming(base);
    }
    return;
  }
  if(t<e.restUntil)return;
  if(!awake){
    if(field&&dist(e,e.home)>1)watchMove(e,e.home,52,dt);
    return;
  }
  if(e.wait<=0&&d<=(bat?91:105)){
    if(otherWind60(e))return;
    e.startX=e.x;e.startY=e.y;e.tx=p.x;e.ty=p.y;
    e.wind=e.delay=bat?.72:.85;e.radius=bat?27:35;
    return;
  }
  // O escorpião recua para manter o alcance da cauda.
  if(!bat&&d<54&&e.wait>.28){
    const ux=(e.x-p.x)/Math.max(1,d),uy=(e.y-p.y)/Math.max(1,d);
    e.x=clamp(e.x+ux*dt*44,field?100:86,field?1000:820);
    e.y=clamp(e.y+uy*dt*44,field?408:265,field?655:425);
  }else if(d>(bat?49:80))watchMove(e,p,bat?70:42,dt);
}
function sentinelDamage(e,m){
  let damage=connectBlade(e,m);
  e.recoil=t;
  if(t<e.openUntil){
    damage=Math.ceil(damage*1.45);
    strike.shown=damage;e.openUntil=0;
    say("Brecha aproveitada · +45%");
  }
  return damage;
}
function sentinelArt(e){
  const bat=e.id===0,u=e.wind>0?1-e.wind/e.delay:0,spent=t<e.restUntil;
  const flash=t-e.recoil<.14,impact=t-(e.impact??-1);
  const ice=p.vale.zone===2,wing=ice?"#64d8fe":"#b687e8";
  g.save();
  if(e.wind>0||impact<.24){
    g.save();g.translate(e.tx,e.ty);
    if(e.wind>0){
      ellipse(0,0,e.radius,e.radius,"#ae183e73");
      g.beginPath();g.arc(0,0,e.radius,-Math.PI/2,Math.PI*(2*u-.5));
      g.strokeStyle="#fff0a0";g.lineWidth=3;g.stroke();
      for(let i=0;i<4;i++){g.rotate(Math.PI/2);box(-1,e.radius-7,2,10,cream)}
    }else{
      g.globalAlpha=1-impact/.24;
      for(let j=0;j<10;j++){g.rotate(Math.PI/5);ellipse(0,8+impact*130,2,6,bat?wing:"#ffd278")}
    }
    g.restore();
  }
  g.translate(e.x,e.y);
  ellipse(0,0,bat?18:25,6,"#1d142a69");
  if(flash)g.translate(4*Math.sin((t-e.recoil)*36),-3);
  if(bat){
    const lift=spent?0:e.wind>0?Math.sin(u*Math.PI)*18:9+3*Math.sin(t*6);
    g.translate(0,-12-lift);
    for(const dir of [-1,1]){
      g.save();g.scale(dir,1);g.rotate(spent?.42:e.wind>0?u*1.1-.78:.43*Math.sin(t*12));
      shape("M3 1Q17 -22 38 -15L32 -9L34 3Q23 -3 19 8Q13 4 7 10Z",wing,ink,2);
      shape("M6 4Q18 -9 33 -12L26 -4L19 6L13 3Z",ice?"#2875ab":"#60489e");
      shape("M5 1Q18 -16 34 -14M17 -9L19 6",null,"#fff2c8",1);
      g.restore();
    }
    shape("M-11 -15L-2 -8H3L12 -15L10 3L0 13L-10 3Z",flash?cream:"#352749",ink,2);
    shape("M-6 2L-4 9L-2 4H2L4 9L6 2Z","#fff7d4");
    for(const d of [-1,1])ellipse(5*d,-2,2,2.5,e.wind>0?"#ff7659":"#a4fbff");
  }else{
    const gold=p.vale.zone===4?"#f9af38":"#fc6d35",a=e.wind>0?u:0;
    const reach=impact<.22?1-impact/.22:0;
    const tipX=reach?(e.tx-e.x)*reach:Math.sin(t*3)*5;
    const tipY=reach?(e.ty-e.y)*reach:-39-a*13+(spent?20:0);
    for(let j=0;j<=10;j++){
      const q=j/10,bend=Math.sin(q*Math.PI);
      const x=-19*bend+q*tipX,y=-7+(tipY+7)*q-9*bend;
      ellipse(x,y,5,5,ink);ellipse(x,y-1,4,3.6,j%2?gold:"#a2473b");
    }
    shape("M"+tipX+" "+tipY+"l11 2 4 11 -9 -6Z",cream,ink);
    for(const d of [-1,1]){
      g.save();g.scale(d,1);
      for(let i=0;i<3;i++)shape("M8 "+(-12+i*4)+"l11 -3 6 6",null,ink,3);
      g.translate(18,-15);g.rotate(a*-.9+Math.sin(t*5)*.1);
      shape("M-7 5Q-8 -8 0 -14L1 -4L9 -12Q16 7 0 8Z",gold,ink,2);
      g.restore();
    }
    ellipse(0,-10,13,11,ink);ellipse(0,-12,11,8,flash?cream:"#923c39");
    for(const d of [-1,1])ellipse(5*d,-10,2,2.5,"#fff195");
  }
  const top=bat?-69:-76;
  const y=Math.abs(p.x-e.x)<54&&Math.abs(e.y+top-p.y+18)<34?20:top;
  tag(0,y,t<e.openUntil?"BRECHA":e.name,t<e.openUntil?"#99ffdc":cream);
  box(-23,y+4,46,5,ink);box(-22,y+5,44*e.hp/e.max,3,"#ff735d");
  g.restore();
}
const posts=[{x:336,y:380,name:"Ari",bit:1},{x:764,y:380,name:"Zel",bit:2}];
function postNear(){return posts.find(a=>dist(p,a)<44)}
function relayHint(){
  const n=p.bruma.lights||0;
  return n===3?"Broche das vigílias · +0,5 s para contra-atacar após defesa perfeita.":
    (n===1?"Procure Zel perto da Vila do Sol →":n===2?"← Procure Ari perto do Cedro":"Encontre Ari e Zel nos lampiões entre as vilas e a guilda.")+
    " Saia da marca e acerte a brecha para causar 45% a mais no primeiro golpe.";
}
function relayTalk(a){
  const b=p.bruma,west=a.bit===1,lit=b.lights&a.bit;
  const title=a.name+(west?" • Vigia do Cedro":" • Vigia do Sol");
  if(lit)return dialog(title,(b.lights===3?
    (west?"Zel respondeu com três lampejos. Ainda lembra do nosso código.":"Ari deixou a luz acesa até eu chegar. Dessa vez eu voltei pra casa.") :
    (west?"Meu irmão ainda não respondeu. Siga para leste.":"Ainda não vejo a luz da minha irmã. Siga para oeste."))+
    "<br><br>"+relayHint());
  if(!(b.wins&a.bit))return dialog(title,west?
    "Ari cobre a lanterna com a capa. “Se eu chamar meu irmão agora, a Asa de Cinza mergulha em cima dele. Desça à esquerda. Quando ela abrir as asas, saia do círculo e ataque na queda.”":
    "Zel mostra o furo no escudo. “Fui atrás do Ferrão e ele me acertou de longe. Desça à direita. Espere a cauda subir e corra na direção dele, para fora da marca.”");
  dialog(title,(west?"Ari tira a capa da lanterna. “Três lampejos. Era assim que eu chamava o Zel pra voltar.”":
    "Zel endireita o pavio. “Eu disse que conseguia fazer a ronda sozinho. Não conte à Ari que passei a noite esperando o sinal dela.”")+
    (b.lights?"<br><br>O outro posto já está aceso. Junte as metades do broche.":""),[["Acender lampião",()=>{
      if(b.lights&a.bit||!(b.wins&a.bit))return;
      b.lights=(b.lights||0)|a.bit;
      return ()=>dialog(b.lights===3?"Broche das vigílias":"Um sinal na névoa",relayHint());
    }]]);
}
function drawPosts(){
  for(const a of posts){
    const west=a.bit===1,dir=west?-1:1,lit=p.bruma.lights&a.bit,won=p.bruma.wins&a.bit;
    const x=a.x+dir*32,y=a.y;
    for(let i=1;i<=6;i++){
      const u=i/7,tx=a.x+dir*(98*u+9*Math.sin(u*5)),ty=y+112*u;
      if(won)ellipse(tx,ty,2,2,lit?"#fff0a7":"#e9d09a");
      else if(west){
        g.save();g.translate(tx,ty);g.rotate(i*.83);
        shape("M-7 0Q0 -7 8 0Q0 6 -7 0Z","#c59deb",ink);box(-6,-.5,12,1,cream);g.restore();
      }else for(const d of [-1,1])ellipse(tx+d*4,ty+d,1.6,4,"#775033",d*.55);
    }
    ellipse(x,y,11,4,shade);box(x-2,y-31,5,32,wood);
    box(x-7,y-36,14,17,ink);box(x-5,y-34,10,13,lit?"#ffe37e":"#70859b");
    g.save();g.translate(x,y-36);shape("M-10 1L0 -8L10 1Z",west?"#527bb0":"#dc7542",ink);g.restore();
    if(lit)glow(x,y-27,34+4*Math.sin(t*5),"#fff0a4cd");
    const shift=workShift([[0,0,0],[6,0,10],[10,8,0],[16,0,12],[20,0,0]]);
    hero(a.x-(25+shift.x)*dir,y-7+shift.y,west?"#387e83":"#ad5338",west?"#4b3042":"#814132",shift.walk,false);
    tag(a.x-25*dir,y-54,a.name+(won&&!lit?" !":""),won&&!lit?"#ffdf72":cream);
  }
}
