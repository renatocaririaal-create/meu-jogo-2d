// Mirar alguns passos à frente evita cruzar as duas filas no meio da ponte.
// Ao sair do tablado, retome o destino real, mesmo se ele estiver na cabeceira.
function crossingPlan63(h,a){
  if(h.x<685&&a.x>=685){
    if(h.x<=561&&(h.y<321||h.y>365))return {x:553,y:361};
    if(h.x<540)return {x:550,y:361};
    return {x:Math.min(h.x+25,692),y:361};
  }
  if(h.x>561&&a.x<=561){
    if(h.x>=685&&(h.y<321||h.y>365))return {x:694,y:326};
    if(h.x>707)return {x:696,y:326};
    return {x:Math.max(h.x-25,550),y:326};
  }
  return a;
}
function ivoKnot63(){
  if(p.knot63===1)return "Ivo troca o pano do cantil. “O nó da Luna. Aprendi a soltar com uma mão só.”";
  if(p.knot63===2)return "Ivo puxa o cabo da guarda. “Usei o nó da Luna. Agora posso segurar quem escorrega.”";
  return "";
}
function ivoDuty63(){
  const duty=people[4].task;
  if(duty==="Cantis")return "Ivo alinha os cantis pela marca de água. ";
  if(duty==="Cabos")return "Ivo dá um puxão em cada cabo da ponte. ";
  if(duty==="Ronda")return "Ivo confere as pegadas na margem. ";
  return "Ivo vigia a outra margem. ";
}
