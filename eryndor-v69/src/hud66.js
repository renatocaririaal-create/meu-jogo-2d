function forgeMemo66(){
  if(!resinWon())return "";
  if(p.temper66===1)return "Avanço • Esquiva recarrega 0,2 s antes.";
  if(p.temper66===2)return "Aparo • +0,6 s para contra-atacar após defesa perfeita.";
  return "Leve a pinha a Rui na Forja de Elden, à esquerda da Guilda.";
}
function tuskGuide66(e){
  if(e.phase==="rachou"){
    if(t<e.retry66)return "<small>GRAVAÇÃO FALHOU</small>Aguarde um instante";
    const title=e.retry66?"TENTE SALVAR":e.precise66?"ESQUIVA PRECISA":"CASCA RACHADA";
    return "<small>"+title+"</small>Ataque • "+Math.ceil(Math.max(0,e.wait))+" s";
  }
  if(e.phase==="mira"||e.phase==="corrida")return "<small>"+(e.crash?"TRONCO NA MIRA":"FORA DO TRONCO")+"</small>Saia da faixa!";
  return "<small>GUARDIÃO DE RESINA</small>Alinhe com o tronco";
}
