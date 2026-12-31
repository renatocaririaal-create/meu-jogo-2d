"""Cenários isolados de maestria com dois alvos, sem mover o jogador."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 a=b.new_page(viewport=dict(width=393,height=852),has_touch=True)
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(22000)
 a.add_init_script('if(!localStorage.elden23)localStorage.elden23=JSON.stringify({prologue:true,gold:1234})')
 a.goto(sys.argv[1])
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 a.wait_for_function("offline==='Offline pronto' && last>0")
 old=ev("localStorage.elden23")
 assert ev("""()=>{
   attack(false);
   if(p.mastery[0].hits)return false;
   const [a,b]=enemies;
   function setup(){
     for(const [i,e] of [a,b].entries())Object.assign(e,{x:p.x+22+i*6,y:p.y,hp:1000,life:1000});
     cd=0;t+=2;
   }
   setup();attack(true);
   if(p.mastery[0].hits||a.hp===1000)return false;
   for(let i=1;i<=8;i++){
     setup();attack(false);
     if(a.hp===1000||b.hp!==a.hp||p.mastery[0].hits!==i)return false;
   }
   for(let i=1;i<=3;i++){
     setup();p.art=i;attack(false);p.art=0;t+=1;tickShot();
     if(p.mastery[i].hits!==1)return false;
   }
   bag();return p.gold===1234;
 }""")
 tap("Herói");tap("Maestrias");tap("◆ Espada · Escolher talento");tap("Impacto")
 assert ev("p.mastery[0].talent===1 && trainArt(0)===2 && trainArt(1)===0")
 tap("◆ Espada · Impacto");tap("Sintonia")
 assert ev("(()=>{magic=1;aimBlade();strike=null;strikeDamage(false);strikeDamage(false);return magic===.7&&p.mastery[0].hits===8})()")
 a.context.set_offline(True)
 assert a.reload().from_service_worker
 a.wait_for_function("last>0")
 assert ev("p.mastery[0].talent===2&&p.mastery[3].hits===1&&localStorage.elden23")==old
 assert not errors,errors
 print("OK quatro armas, acerto duplo, erro, Pulso, talentos, migração e offline")
