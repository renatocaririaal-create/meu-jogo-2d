"""Percurso a pé com a companhia em outras regiões para isolar o duelo."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden37)localStorage.elden37=JSON.stringify({prologue:true,gold:37,party:false,lv:5,hp:180,fieldTrial:4,armor:2,blade:2,pots:2})')
 r=a.goto(sys.argv[1],timeout=50000)
 assert r.ok and "V0.59" in a.title()
 print(r.status,a.title())
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden37")
  # Mantém o herói na praça e os monstros nos ninhos originais.
  ev("""()=>{p.company=newCompany();for(const h of p.company.heroes)if(!h.zone)h.zone=4}""")
  walk("d","p.x>=795")
  walk("s","p.y>=394")
  import base64
  def snap(name,condition):
   data=ev("""condition=>new Promise((done,fail)=>{
    const end=performance.now()+14000;
    function frame(){
      const w=p.company.beasts[12];
      if(eval(condition))done($("map").toDataURL());
      else if(performance.now()>end)fail(Error(condition));
      else requestAnimationFrame(frame)
    }
    frame()
   })""",condition)
   open("/tmp/"+name+".png","wb").write(base64.b64decode(data.split(",")[1]))
  snap("preparo","w.warn>.33")
  snap("voo","w.warn>.05&&w.warn<.18")
  snap("terra","w.cutTime>0")
  a.wait_for_function("p.company.beasts[12].warn>.48")
  walk("w","p.y<=357")
  snap("presa","w.snag>0")
  walk("s","p.y>=377")
  a.keyboard.down("Space")
  a.wait_for_function("p.company.beasts[12].hp<p.company.beasts[12].life")
  a.keyboard.up("Space")
  tap("Mochila");tap("Voltar")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden37")==old
  assert ev("JSON.parse(localStorage.elden59).fieldTrial===4")
  assert not errors,errors
  print("OK ponte, investida, esquiva, foice presa, arma, migração e offline")
  assert ev("""()=>{
    const w=p.company.beasts[12];w.snag=.7;swing={art:0};strike=null;
    if(connectBlade(w,false)!==strike.damage+6)return false;
    strike=null;if(connectBlade(w,true)!==strike.damage)return false;
    w.snag=0;strike=null;return connectBlade(w,false)===strike.damage
  }""")
  print("OK +6 só com arma durante a abertura")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,w:p.company.beasts[12]})"),errors)
  b.close()
