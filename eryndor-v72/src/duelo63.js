// A saída da ponte é um encontro de dois. A flor tenta cobrir um flanco,
// mantendo o herói ao alcance do Pulso e deixando o parceiro visível.
function flankFlower63(e,other){
  if(!e.side63)e.side63=other.y>p.y? -1 : 1;
  if(p.y>545)e.side63=-1;
  else if(p.y<205)e.side63=1;
  else if((other.y-p.y)*e.side63>22)e.side63*=-1;
  return {x:p.x+49,y:p.y+56*e.side63};
}
function coil63(e,u){
  return e.id===0&&u<.44?Math.sin(Math.PI*u/.44)*10*(e.origin.x>=e.mark.x?1:-1):0;
}
