"""Após referencia73.py, janelas73.py e arte73.py. Usa convert para codificação JPEG."""
from pathlib import Path
from base64 import b64encode
from subprocess import check_output
html="""<!doctype html><html lang="pt-BR"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Eryndor • As duas janelas</title>
<style>body{background:#10172b;color:#eee7ce;font:16px/1.55 system-ui;max-width:840px;margin:auto;padding:18px}h1,h2,a{color:#ffd483}h2{font-size:1.25rem;margin-top:2em}section{display:flex;gap:10px}figure{margin:0;flex:1;min-width:0;text-align:center}img{display:block;width:100%;cursor:zoom-in;border-radius:9px}figcaption{margin:6px;color:#9ce5de}dialog{padding:4px;max-width:96vw;background:#10172b;border:1px solid #ffdc92;border-radius:9px}dialog img{max-height:90vh;object-fit:contain;cursor:zoom-out}dialog::backdrop{background:#03091def}</style>
<a href="./">Jogar V0.73</a> · <a href="../eryndor-v72/">Jogar V0.72</a> · <a href="https://github.com/renatocaririaal-create/meu-jogo-2d/blob/main/eryndor-v73/RELATORIO.md">Relatório</a>
<h1>As duas janelas</h1>Mesmo perfil de nível 20, no Chromium móvel em 360 × 740. As capturas mostram momentos equivalentes de partidas diferentes. Toque numa imagem para ampliar e toque novamente para fechar."""
def photo(name,label):
 global html
 f=Path('/tmp/'+name)
 raw=check_output(['convert',str(f),'-quality','91','jpg:-']) if f.suffix=='.png' else f.read_bytes()
 html+=f'<figure><figcaption>{label}</figcaption><img tabindex="0" alt="{label}" src="data:image/jpeg;base64,{b64encode(raw).decode()}"></figure>'
for n,t in [('cedro','Chegada pelo oeste'),('eco','Ponte e abrigo'),('aviso1','Primeiro ataque • faixa inclinada'),('aviso2','Segundo ataque • círculo'),('aviso0','Terceiro ataque • do círculo ao X'),('brecha','Após a esquiva'),('carta','A carta de Cora')]:
 html+=f'<h2>{t}</h2><section>'
 for a,b in [('referencia73','V0.72'),('janelas73','V0.73')]:photo(a+'-'+n+'.jpg',b)
 html+='</section>'
html+='<h2>As duas pousadas • V0.73</h2>'
for pair in [[('sol','Vila do Sol'),('pergunta','A pista')],[('rota','O sinal'),('oeste','Vila do Cedro')],[('sinal','Transmissão'),('memoria','Depois de recarregar')]]:
 html+='<section>'
 for a,b in pair:photo('janelas73-'+a+'.jpg',b)
 html+='</section>'
html+="<h2>Correções durante a revisão</h2>"
for n in ("cedro","brecha"):
 if not Path("/tmp/proto73-"+n+".jpg").exists():continue
 html+="<section>"
 photo("proto73-"+n+".jpg","Primeira integração")
 photo("janelas73-"+n+".jpg","Após reposicionar")
 html+="</section>"
html+='<h2>Estudo das animações</h2>Poses controladas de Vésper e do Eco. As duas linhas superiores são da V0.72 e as inferiores da V0.73.'
photo('poses73.png','Preparação, impacto, brecha e reação')
html+='<dialog aria-label="Toque para fechar"><img alt=""></dialog><script>const d=document.querySelector("dialog");for(const el of document.querySelectorAll("figure img")){el.onclick=()=>{d.firstChild.src=el.src;d.firstChild.alt=el.alt;d.showModal()};el.onkeydown=e=>{if(e.key==="Enter")el.click()}}d.onclick=()=>d.close()</script></html>'
Path('provas.html').write_text(html)
