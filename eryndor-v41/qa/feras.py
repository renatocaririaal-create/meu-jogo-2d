"""Caminhada real ao bosque e capturas durante os ataques."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 a=b.new_page(viewport=dict(width=393,height=852),has_touch=True)
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(22000)
 a.add_init_script('if(!localStorage.elden30)localStorage.elden30=JSON.stringify({prologue:true,gold:1234,party:true,tactic:2})')
 a.goto(sys.argv[1])
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 a.wait_for_function("offline==='Offline pronto' && last>0")
 old=ev("localStorage.elden30")
 import base64
 def snap(name,condition):
  data=ev("""cond=>new Promise((done,fail)=>{
   const end=performance.now()+14000;
   function frame(){
    if(eval(cond))done($('map').toDataURL());
    else if(performance.now()>end)fail(Error(cond));
    else requestAnimationFrame(frame)
   }
   frame()
  })""",condition)
  open('/tmp/'+name+'.png','wb').write(base64.b64decode(data.split(',')[1]))
 a.keyboard.down("d")
 a.wait_for_function("p.x>=704")
 a.keyboard.up("d")
 snap("salto","enemies[0].jump>13")
 snap("mira","enemies[1].warn>.35")
 snap("impacto","enemies[0].landing>0")
 a.keyboard.down("Space")
 a.keyboard.down("d")
 a.wait_for_function("p.x>=890")
 a.keyboard.up("d")
 a.keyboard.up("Space")
 snap("batedor","enemies[3].warn>0")
 a.context.set_offline(True)
 assert a.reload().from_service_worker
 a.wait_for_function("last>0")
 assert ev("localStorage.elden30")==old
 assert not errors,errors
 print("OK caminhada, salto, disparos, impacto, migração e offline")
 # Cenário isolado de erro e dano, depois do percurso real.
 assert ev("""()=>{
   const e=enemies[0];p.dead=p.dead.filter(id=>id!==0);
   const origin={x:p.x-40,y:p.y},mark={x:p.x-29,y:p.y};
   Object.assign(e,{origin,mark,warn:.01,duration:.64,radius:24,stunned:0,hp:500,life:500});
   updateEnemies(.02);
   if(e.stunned<=0)return false;
   strike=null;swing={art:0};
   const amount=connectBlade(e,false);
   if(amount!==strike.damage+5)return false;
   strike=null;
   if(connectBlade(e,true)!==strike.damage)return false;
   const scout=enemies[3];p.dead=p.dead.filter(id=>id!==3);
   Object.assign(scout,{x:p.x+60,y:p.y,cd:0,warn:0,stunned:0});
   walk=true;direction=[0,1];updateEnemies(.02);
   return scout.warn>0&&scout.mark.y===p.y+25
 }""")
 print("OK exposição, bônus exclusivo de arma e mira antecipada")
