// O alvo fica parado durante o golpe. Uma esquiva longa pode levar o herói
// para longe do guarda antes do impacto.
function guardHint61(){
  for(const e of valeFoes){
    if((e.id!==2&&e.id!==4)||e.wind<=0)continue;
    if(dist(p,e.mark)>=e.radius)return "Fique fora da marca";
    return e.id===4?"Martelo · desvie!":magic<=0&&dist(p,e)<=89?"Use o pulso!":"Saia da marca!";
  }
  for(const e of valeFoes){
    if((e.id!==2&&e.id!==4)||zBank(e)!==zBank(p))continue;
    const d=dist(p,e);
    if(e.stun>0&&d<=108)return e.id===4?"Orc · ataque!":"Guarda aberta · ataque";
    if(e.id===2&&e.block&&d<=89)return magic<=0?"Escudo · use o pulso":"Escudo · desvie!";
  }
  return "";
}
function routeHint61(){
  const arrow=(x,y)=>Math.abs(x-p.x)>Math.abs(y-p.y)?x>p.x?"→":"←":y>p.y?"↓":"↑";
  // Primeiro alinhar com o tablado. A seta para o destino final só aparece
  // depois de alcançar a margem correta.
  const bridge=east=>{
    if(p.y<474||p.y>544)return arrow(east?842:946,509);
    return east?"→":"←";
  };
  if(p.ridge.raid)return "Defenda a aldeia "+(p.x>842?bridge(false):arrow(523,317));
  if(p.bell61===2){
    if(p.x>842)return "Ponte "+bridge(false)+" · Aldeia";
    return nearVillage61()?"Escolha a carga":"Aldeia "+arrow(523,317);
  }
  if(!(p.ridge.wins&32)&&dist(p,{x:1216,y:722})<238)
    return valeFoes.some(e=>e.id===5&&e.wind>0)?"Desvie do fogo!":"Draco de Cinza";
  if(p.bell61<2){
    if(p.x<946)return "Ponte "+bridge(true)+(p.bell61?" · Sino":" · Orc");
    if(!p.bell61){
      const orc=valeFoes.find(e=>e.id===4);
      if(orc)return dist(p,orc)<70?"Desvie do martelo":"Orc "+arrow(orc.x,orc.y);
    }
    return nearBell61()?"Toque o sino":"Sino "+arrow(997,426);
  }
  return p.ridge.wins&32?"Castelo de Bruma":p.x>910?"Dragão "+arrow(1216,722):"Aldeia ↑ · Ponte →";
}

// As placas usam linha de base y-42 e fonte de 9 px com contorno.
function workerTagY61(h){
  const base=h.y-43;
  for(const [i,[x,y,name]] of ridgeSites.entries()){
    if(i===2||Math.abs(h.x-x)>name.length*3+32)continue;
    if(Math.abs(base-(y-42))<14)return y-56;
  }
  return base;
}
