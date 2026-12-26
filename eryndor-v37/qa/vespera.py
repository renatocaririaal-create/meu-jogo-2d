"""Percurso da sombra em duas partidas da V0.24."""
from playwright.sync_api import sync_playwright,expect
import sys,json
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 for vow in sys.argv[3:] or ["luna","mira"]:
  south=vow=="luna"
  c=b.new_context(viewport=dict(width=852 if south else 393,height=393 if south else 852),has_touch=True)
  a=c.new_page()
  errors=[]
  a.on("pageerror",lambda e:errors.append(str(e)))
  old=json.dumps(dict(q=4,prologue=True,vow=vow,echo=True,ribbon=4,party=south,lv=6,hp=200,blade=2,maxBlade=2,armor=2,maxArmor=2,hunt=3,caveQuest=3,dead=[4]))
  a.add_init_script("if(!localStorage.elden24)localStorage.elden24="+json.dumps(old))
  a.set_default_timeout(26000)
  a.goto(sys.argv[1])
  ev=a.evaluate
  def tap(s):a.get_by_role("button",name=s,exact=True).tap()
  def walk(k,goal):
   a.keyboard.down(k)
   try:a.wait_for_function(goal)
   finally:a.keyboard.up(k)
  try:
   a.wait_for_function("offline==='Offline pronto'")
   walk("d","p.x>=623")
   tap("Tocar a sombra");tap("Seguir Nilo")
   for i,x in enumerate([565,505,445],1):
    assert ev('trackedPoint("fita").x')==x
    walk("a",f"p.x<={x+2}")
    assert ev("p.eve")==i
    a.wait_for_function(f"p.eve==={i+1}")
    if i==1:
     c.set_offline(True)
     assert a.reload().from_service_worker
     a.wait_for_function('last>0')
     assert ev("p.eve===2")
   tap("Escutar Nilo")
   expect(a.locator("#card")).to_contain_text("Luna" if south else "Mira")
   tap("Passo · esquiva a cada 2 s" if south else "Vigília · contra-ataque por 2,5 s")
   assert a.reload().from_service_worker
   a.wait_for_function('last>0')
   assert ev("!eveAction()&&!evePoint()&&localStorage.elden24")==old
   assert ev("p.eve")==(5 if south else 6)
   assert ev("()=>{guardStart=t;incoming(8);dash();return [dashDelay,Math.round((counterEnd-t)*10)]}")==([2,15] if south else [2.4,25])
   assert not errors,errors
   print(vow,"percurso, offline, efeito e salvamento OK",flush=True)
  except Exception:
   print(errors,ev('[p.x,p.y,p.eve,eveHold,$("use").textContent]'),flush=True)
   raise
  c.close()
 b.close()
