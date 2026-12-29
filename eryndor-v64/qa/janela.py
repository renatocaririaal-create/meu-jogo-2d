"""Investigação em Elden a pé, com recarga entre os relatos."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden29)localStorage.elden29=JSON.stringify({prologue:true,gold:37,hp:10,pots:2})')
 a.goto(sys.argv[1],timeout=50000)
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden29")
  tap("Mochila");tap("Mundo");tap("Mapa de Elden");tap("A Nona Janela");tap("Seguir trilha")
  walk("d","p.x>=476")
  walk("w","p.y<=322")
  tap("Falar • Ada");tap("Investigar a janela")
  reverse="nina" in sys.argv[3:]
  walk("s","p.y>=350")
  if reverse:
   walk("a","p.x<=210")
   walk("s","p.y>=375")
   tap("Falar • Nina")
  else:
   walk("a","p.x<=165")
   walk("w","p.y<=322")
   tap("Falar • Téo")
  tap("Anotar pista")
  c.set_offline(True)
  assert a.reload().from_service_worker
  if reverse:
   assert ev("p.windowCase===4&&trackedPoint(p.pin).name.includes('Téo')")
   walk("a","p.x<=165")
   walk("w","p.y<=322")
   tap("Falar • Téo");tap("Anotar pista")
   walk("s","p.y>=350")
  else:
   assert ev("p.windowCase===2&&trackedPoint(p.pin).name.includes('Nina')")
   walk("s","p.y>=375")
   walk("d","p.x>=210")
   tap("Falar • Nina");tap("Anotar pista")
   walk("w","p.y<=350")
  walk("d","p.x>=477")
  walk("w","p.y<=322")
  tap("Falar • Ada");tap("Gota")
  expect(a.locator("#card")).to_contain_text("Tente novamente")
  tap("Lua");tap("Folha");tap("Gota")
  ev("""()=>{const b=$('card').querySelector('button');b.click();b.click()}""")
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("p.windowCase===5&&!windowPoint()&&potionPower()===60&&localStorage.elden29")==old
  tap("Usar poção")
  assert ev("p.hp===70&&p.pots===1")
  assert ev("()=>{p.vale.fair=2;return potionPower()===85}")
  assert not errors,errors
  print("OK percurso, migração, pistas offline, erro, receita única e cura")
 except Exception:
  print(errors,ev("[p.x,p.y,p.windowCase,$('use').textContent,$('card').innerText.slice(0,100)]"),flush=True)
  raise
 b.close()
