// Os canteiros acompanham a margem sul. Aceite também a linha central da estrada.
if(p.vale.letter!==3 || ![0,1,2,3].includes(p.herb)) p.herb=0;
function flowerTarget(){
  if(p.vale.zone!==1||p.vale.letter!==3||p.herb!==1)return null;
  const bed=Math.round((p.x-290)/65);
  if(bed<0||bed>2||p.y<320)return null;
  return {name:"Examinar flor",bed};
}
