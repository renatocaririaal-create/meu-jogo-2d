"""Cerco na saída da ponte por teclado e toque."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 a=b.new_page(viewport=dict(width=393,height=852),has_touch=True)
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(22000)
 a.add_init_script('if(!localStorage.elden35)localStorage.elden35=JSON.stringify({prologue:true,gold:1234,lv:5,hp:180,armor:2,blade:2,fieldTrial:4})')
 a.goto(sys.argv[1])
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 a.wait_for_function("offline==='Offline pronto' && last>0")
 old=ev("localStorage.elden35")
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
 ev("""()=>{
   window.duo={both:false,jumps:[],landings:[]};
   let prev=[0,0,0];
   function check(){
     const [a,,b]=enemies;
     if(a.warn>0&&b.warn>0)duo.both=true;
     for(const e of [a,b]){
       if(e.warn>0&&!prev[e.id])duo.jumps.push([e.id,t]);
       if(e.id===2&&prev[2]&&!e.warn&&e.landing>0)
         duo.landings.push([e.flank,e.y-e.mark.y]);
       prev[e.id]=e.warn;
     }
     requestAnimationFrame(check);
   }
   check()
 }""")
 a.keyboard.down("d")
 a.wait_for_function("p.x>=768")
 a.keyboard.up("d")
 snap("aviso","enemies[2].warn>.45")
 snap("asas","enemies[2].jump>14")
 snap("pouso","enemies[2].landing>0")
 print(ev("duo"))
 assert ev("!duo.both&&[0,2].every(id=>duo.jumps.some(j=>j[0]===id))&&duo.landings.some(([side,y])=>Math.abs(side*32-y)<.01)")
 tap("Pulso arcano")
 a.keyboard.down("Space")
 a.wait_for_function("p.dead.length>0")
 a.keyboard.up("Space")
 a.context.set_offline(True)
 assert a.reload().from_service_worker
 a.wait_for_function("last>0")
 assert ev("localStorage.elden35")==old
 assert ev("JSON.parse(localStorage.elden46).fieldTrial===4 && p.dead.length>0")
 assert not errors,errors
 print("OK V35 → V41, ponte, turnos, pouso lateral, combate e offline")
 b.close()
