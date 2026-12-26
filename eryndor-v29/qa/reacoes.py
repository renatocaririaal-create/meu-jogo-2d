"""Teste isolado da IA, sem deslocar o jogador."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 a=b.new_page(viewport={"width":393,"height":852},has_touch=True)
 a.goto(sys.argv[1])
 a.get_by_text('Pular abertura',exact=True).tap()
 assert a.evaluate("""()=>{
   for(const id of [1,3]){
     const e=enemies[id];
     Object.assign(e,{x:p.x+55,y:p.y,warn:.8,hp:80,duration:.92,mark:{x:p.x,y:p.y}});
     magic=0;attack(true);
     if(e.warn||e.stunned!==.95)return false;
     const hp=p.hp;
     for(let i=0;i<18;i++)updateEnemies(.05);
     if(hp!==p.hp||e.x!==p.x+55)return false;
   }
   return true;
 }""")
 print("Pulso interrompe os dois disparos sem dano residual")
 b.close()
