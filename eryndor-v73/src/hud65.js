// O destino é a entrada da vila. A moradora continua seguindo a própria rotina.
destinations.trevo65=["Vila do Trevo",1,138,343];
function windHint65(){
  if(routeInfo()&&p.routeKey!=="trevo65")return "";
  const title="<small>Recado do vento</small>";
  if(p.vale.zone===1){
    if(p.wind65!==1||p.x>365)return "";
    const r=resident(0);
    return title+(dist(p,r)<70?"Fale com Iara":"Iara "+postArrow59(r));
  }
  if(!p.wind65&&p.x>750&&p.x<870&&Math.abs(p.y-310)<43&&!p.routeKey)
    return "<small>Ramal de Aster</small>↓ Sino do Mirante";
  if(p.wind65!==1)return "";
  if(p.y>=258&&p.y<=362)return title+"Trevo →";
  if(p.y<258)return title+"↓ Até o cruzamento";
  if(p.y<538&&p.x>670)return title+"↑ Depois à direita";
  return "";
}
function windMap65(){
  const actions=routeActions();
  if(p.wind65===1&&!routeInfo()&&(p.vale.zone!==1||p.x>365))
    actions.unshift(["Guiar até o Trevo",()=>selectRoute("trevo65")]);
  const note=p.wind65===1?"Bilhete de Sena • Iara fica no Trevo, primeira vila do Vale de Aster.":
    p.vale.zone===7?"Norte • Cais e Aster<br>Sul • Pinheiros, Serra e Bruma":
    "Siga a trilha azul e continue andando para cruzar as divisas.";
  return {note,actions};
}
