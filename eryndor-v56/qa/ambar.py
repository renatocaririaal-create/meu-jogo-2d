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
 a.add_init_script('if(!localStorage.elden40)localStorage.elden40=JSON.stringify({prologue:true,gold:37,party:false,lv:5,hp:180,fieldTrial:4,armor:2,blade:2,pots:2})')
 r=a.goto(sys.argv[1],timeout=50000)
 assert r.ok and "V0.56" in a.title()
 print(r.status,a.title())
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden40")
  # Mantém o herói na praça e os monstros nos ninhos originais.
  ev("""()=>{p.company=newCompany();for(const h of p.company.heroes)if(!h.zone)h.zone=4}""")
  a.keyboard.down("Space");walk("d","p.x>=884");a.keyboard.up("Space")
  import base64
  def snap(name,condition):
   data=ev("""condition=>new Promise((done,fail)=>{
    const end=performance.now()+14000;
    function frame(){
      const w=enemies[3];
      if(eval(condition))done($("map").toDataURL());
      else if(performance.now()>end)fail(Error(condition));
      else requestAnimationFrame(frame)
    }
    frame()
   })""",condition)
   open("/tmp/"+name+".png","wb").write(base64.b64decode(data.split(",")[1]))
  snap("carga","w.warn>.45")
  a.wait_for_function("enemies[3].warn>.68 && dist(p,enemies[3].mark)<15")
  walk("w","p.y<=314")
  snap("semente","!!w.seedRun")
  snap("voo","w.seedRun?.age>.70")
  a.wait_for_function("!enemies[3].seedRun && enemies[3].cd<=.21")
  a.wait_for_function("enemies[3].warn>.65")
  walk("s","p.y>=355")
  a.wait_for_function("!!enemies[3].seedRun")
  walk("w","p.y<=324")
  snap("queda","w.stunned>0&&!w.seedRun")
  hp=ev("enemies[3].hp")
  tap("Pulso arcano")
  assert ev("enemies[3].hp")<hp
  tap("Mochila");tap("Voltar")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden40")==old
  assert ev("JSON.parse(localStorage.elden56).fieldTrial===4&&!enemies[3].seedRun")
  assert not errors,errors
  print("OK V40 → V55, ponte, disputa dos dois lados, Pulso e offline")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,w:enemies[3]})"),errors)
  b.close()
