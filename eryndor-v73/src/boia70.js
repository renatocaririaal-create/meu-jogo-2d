// A lente fica a sudeste. Cada ponto tem sua própria área de interação.
function nearBuoy70(){
  return p.harbor&&p.tide>=2&&p.buoy70===0&&Math.hypot(p.x-1005,p.y-306)<40;
}
function bellActions70(){
  return p.buoy70&&jettyNear()?[["Sino das Andorinhas",()=>bellStory70]]:[];
}
