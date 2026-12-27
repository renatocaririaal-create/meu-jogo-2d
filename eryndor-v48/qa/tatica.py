"""Recrutamento a pé e combate com dois alvos preparados."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 a=b.new_page(viewport=dict(width=393,height=852),has_touch=True)
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(22000)
 a.add_init_script('if(!localStorage.elden25)localStorage.elden25=JSON.stringify({prologue:true,gold:1234})')
 a.goto(sys.argv[1])
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 a.wait_for_function("offline==='Offline pronto' && last>0")
 old=ev("localStorage.elden25")
 def menu():
  tap("Mochila");tap("Grupo");tap("Táticas de Luna")
 menu()
 expect(a.locator("#card")).to_contain_text("Formar grupo")
 tap("Voltar");tap("Voltar")
 a.keyboard.down("d")
 a.wait_for_function("p.x>=401")
 a.keyboard.up("d")
 a.locator("#use").tap();tap("Formar grupo")
 assert ev("p.party&&p.tactic===0")
 menu();tap("Raio lunar")
 a.context.set_offline(True)
 assert a.reload().from_service_worker
 a.wait_for_function("last>0")
 assert ev("p.tactic===1&&p.gold===1234&&localStorage.elden25")==old
 assert ev("""()=>{
   attack(true);
   if(aid>0)return false;
   const [a,b]=enemies;
   for(const [i,e] of [a,b].entries())Object.assign(e,{x:p.x+30+i*9,y:p.y,hp:1000,life:1000});
   magic=0;attack(true);
   const bonus=1000-a.hp-Math.round(spellDamage()*(strike.crit?1.65:1));
   if(a.hp!==b.hp||bonus!==12||aid!==5||lunaRays.length!==2)return false;
   magic=0;attack(true);
   if(strike.moonBolt)return false;
   bag();return true;
 }""")
 tap("Grupo");tap("Táticas de Luna");tap("Barreira")
 assert ev("""()=>{
    if(aid<=0||incoming(19)!==19)return false;
    aid=0;guardStart=t;if(incoming(19)||aid>0)return false;
    guardStart=-10;
    if(incoming(19)!==5||incoming(19)!==19)return false;
    p.hp=30;aid=0;followCompanion(.01);
    return p.hp===30;
 }""")
 menu();tap("Cura")
 a.wait_for_function("p.hp===44")
 assert not errors,errors
 print("OK recrutamento, migração, offline, Pulso em área, defesa perfeita, Barreira e Cura")
