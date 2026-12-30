// Uma recarga comum impede encadear as três ações trocando de tática.
if(!p.party||![0,1,2].includes(p.tactic))p.tactic=0;
const lunaRoles=["Cura","Raio lunar","Barreira"];
const lunaColors=["#7affba","#dfacff","#80ebff"];
let lunaRays=[];
function lunaMenu(){
  if(!p.party)return dialog("Táticas de Luna","Procure Luna a leste da praça de Elden e escolha Formar grupo.",[],bag);
  const heal=lunaHeal63();
  dialog("Táticas de Luna","<strong>"+lunaRoles[p.tactic]+"</strong> · "+(aid>0?"Pronta em "+Math.ceil(aid)+" s":"Pronta")+
    "<br>Uma ação a cada 5 s. Trocar mantém a recarga. Só Cura recupera vida."+
    (p.knot63?"<br>Nó da correnteza • +4 em "+(p.knot63===1?"Cura":"Barreira")+" já incluído.":"")+
    "<br><br><strong>Cura</strong> · recupera até "+heal+" de vida."+
    "<br><strong>Raio lunar</strong> · +12 de dano a cada alvo atingido pelo seu Pulso."+
    "<br><strong>Barreira</strong> · absorve até "+lunaShield63()+" de dano de um golpe direto após a defesa e a proteção da raposa.",
    lunaRoles.map((name,i)=>[name,()=>{p.tactic=i;return ()=>say("Luna • "+name)}]),bag);
}
function lunaGuard(damage){
  if(!p.party||p.tactic!==2||aid>0||damage<=0)return damage;
  aid=5;
  lunaRay(p,2);
  return Math.max(0,damage-lunaShield63());
}
function lunaRay(target,mode){
  lunaRays.push({x:target.x,y:target.y-14,fromX:ally.x,fromY:ally.y-18,mode,start:t,scene:battleScene()});
}
function drawLunaRays(){
  if(!p.party||room)return;
  if(lunaRays.length){
    lunaRays=lunaRays.filter(r=>r.scene===battleScene()&&t-r.start<.48);
    for(const r of lunaRays){
      const u=(t-r.start)/.48,c=lunaColors[r.mode];
      g.save();
      g.globalAlpha=1-u*u;
      g.strokeStyle=c;g.lineWidth=2;
      g.beginPath();g.moveTo(r.fromX,r.fromY);
      g.quadraticCurveTo((r.x+r.fromX)/2,Math.min(r.y,r.fromY)-30*u,r.x,r.y);
      g.stroke();
      g.translate(r.x,r.y);
      glow(0,0,24,c+"99");
      if(r.mode===2)shape("M0 -20L16 -13L13 7Q9 15 0 21Q-9 15 -13 7L-16 -13Z","#52bcff55",c,2);
      else if(r.mode===1)shape("M0 -29L4 -5L15 0L4 3L0 17L-4 3L-15 0L-4 -5Z",cream,c,2);
      else shape("M-3 -10H3V-3H10V3H3V10H-3V3H-10V-3H-3Z",cream,c,1);
      g.restore();
    }
  }
  if(p.tactic){
    g.save();g.translate(ally.x,ally.y-42);
    g.strokeStyle=lunaColors[p.tactic];g.lineWidth=1.8;
    ellipse(0,0,7,7,"#152641ce");
    g.beginPath();g.arc(0,0,7,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp(1-aid/5,0,1));g.stroke();
    shape(p.tactic===1?"M1 -5L-4 1H0L-1 5L4 -1H0Z":"M0 -4L4 -2L3 2L0 5L-3 2L-4 -2Z",g.strokeStyle);
    g.restore();
  }
}
