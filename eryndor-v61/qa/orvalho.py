"""Percurso pelos dois lírios, coleta e recarga offline."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden32)localStorage.elden32=JSON.stringify({prologue:true,gold:37,party:true,lv:5,hp:180,armor:2,blade:2,pots:2})')
 a.goto(sys.argv[1],timeout=50000)
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden32")
  tap("Mochila");tap("Mundo");tap("Mapa de Elden");tap("Orvalho");tap("Seguir trilha")
  assert ev("p.pin==='dew'&&trackedPoint(p.pin).slot===0")
  a.keyboard.down("Space")
  walk("d","p.x>=864")
  a.screenshot(path="/tmp/trilha.png")
  walk("s","p.y>=399")
  a.screenshot(path="/tmp/lirio.png")
  walk("s","p.y>=421")
  a.keyboard.up("Space")
  a.screenshot(path="/tmp/sol.png")
  pots=ev("p.pots")
  tap("Colher orvalho")
  ev("""()=>{const b=$('card').querySelector('button');b.click();b.click()}""")
  assert ev("p.pots")==pots+1
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("!herbNear()&&trackedPoint(p.pin).slot===1")
  a.keyboard.down("Space")
  walk("w","p.y<=345")
  walk("d","p.x>=1034")
  walk("w","p.y<=299")
  a.screenshot(path="/tmp/norte.png")
  walk("w","p.y<=268")
  a.keyboard.up("Space")
  a.screenshot(path="/tmp/lua.png")
  pots=ev("p.pots")
  tap("Colher orvalho");tap("Preparar poção")
  assert ev("p.pots")==pots+1
  assert a.reload().from_service_worker
  assert ev("!trackedPoint('dew')&&localStorage.elden32")==old
  assert ev("()=>{advanceValeDay();return dewBeds.every(ripeHerb)}")
  assert not errors,errors
  print("OK caminhada, combate, duas coletas, clique duplo, offline e renovação")
 except Exception:
  print(errors,ev("[p.x,p.y,p.dewDays,p.pin,$('use').textContent]"),flush=True)
  raise
 b.close()
