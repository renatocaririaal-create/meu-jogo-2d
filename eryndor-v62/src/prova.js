// -1 disponível, bits 1 e 2 independentes, 4 entregue.
if(![-1,0,1,2,3,4].includes(p.fieldTrial))p.fieldTrial=-1;
function trialTarget(){
  if(p.fieldTrial===4)return null;
  if(p.fieldTrial===-1||p.fieldTrial===3)return people[8];
  const e=enemies[p.fieldTrial&1?1:0];
  return {x:e.x0,y:e.y0,name:e.id?"Cuspidor":"Saltador"};
}
function yaraTrial(){
  const n=p.fieldTrial, actions=[];
  let msg="“Meu irmão voltou da ponte com a capa furada e a espada limpa. Hoje é ele que ensina os novatos a sair vivos.”";
  if(n===4)msg="Passo de Folha aprendido. Escapar de um salto no bosque reduz a recarga do Pulso em até 0,8 s.";
  else{
    const check=bit=>n>=0&&(n&bit)?"✓ ":"◇ ";
    msg+="<br><br>"+check(1)+"Saia do círculo antes da queda do Saltador ou do Flanqueador.<br>"+
      check(2)+"Use o Pulso perto do Cuspidor ou do Batedor enquanto ele mira.<br><br>Prêmio • Passo de Folha";
    if(n===-1)actions.push(["Aceitar prova",()=>{
      p.fieldTrial=0;
      if(!p.pin)p.pin="trial";
      return ()=>say("Prova de Yara • Cruze a ponte a leste");
    }]);
    if(n===3)actions.push(["Aprender Passo de Folha",()=>{
      p.fieldTrial=4;
      if(p.pin==="trial")p.pin=null;
      return ()=>say("Passo de Folha • Evite um salto para recarregar o Pulso mais rápido");
    }]);
  }
  actions.push(["A última lanterna",()=>()=>lanternTalk("yara")]);
  if(p.lamp.choice)msg=lampMemory("yara")+"<br><br>"+msg;
  actions.push(["Ver feras",bestiary]);
  dialog("Yara • Batedora",msg+"<br><br>"+huntHint()+" As duas marcas vão ajudar Mira a selar a fenda.",actions);
}
const trialEffects=[];
function trialEffect(e,label){
  if(trialEffects.length>=6)trialEffects.shift();
  trialEffects.push({x:e.x,y:e.y,id:e.id,start:t,label});
}
function trialStep(bit,e){
  if(p.fieldTrial===4&&bit===1&&magic>0){
    magic=Math.max(0,magic-.8);
    trialEffect(e,"Passo de Folha");
  }else if(p.fieldTrial>=0&&p.fieldTrial<3&&!(p.fieldTrial&bit)){
    p.fieldTrial|=bit;
    save();
    trialEffect(e,p.fieldTrial===3?"2/2 • Volte a Yara":bit===1?"1/2 • Esquiva":"1/2 • Interrupção");
  }
}
function scatterCrest(e){trialEffect(e,null)}
const crestColors=["#62e6ff","#b8ef56","#ee94ff","#ffae45"];
function drawTrialEffects(){
  for(let i=trialEffects.length-1;i>=0;i--){
    const f=trialEffects[i],age=t-f.start,u=age/(f.label?1.65:.78);
    if(u>=1){trialEffects.splice(i,1);continue}
    g.save();
    g.globalAlpha*=Math.min(1,(1-u)*3);
    if(f.label)tag(f.x,f.y-58-16*u,f.label,"#fff3a3");
    else{
      const leaf=f.id%2,color=crestColors[f.id];
      glow(f.x,f.y-10,24*(1-u),color+"99");
      for(let j=0;j<8;j++){
        const a=j*2.4+f.id;
        const x=f.x+Math.cos(a)*(21+j*2)*u,y=f.y+Math.sin(a)*17*u;
        const h=12*(1-u)+(leaf?Math.sin(u*Math.PI):Math.abs(Math.sin(u*5))*(1-u))*(15+j*2);
        ellipse(x,y,3,1,"#10231f57");
        g.save();g.translate(x+(leaf?4*Math.sin(9*u+a):0),y-h);g.rotate(a+u*(leaf?4:8));
        shape(leaf?"M-5 0Q-2 -6 5 0Q0 5 -5 0Z":"M-5 0L1 -3L4 0L1 2Z",color,"#173542",.8);
        ellipse(0,-.5,2,.6,"#fff8dc");
        g.restore();
      }
    }
    g.restore();
  }
}
