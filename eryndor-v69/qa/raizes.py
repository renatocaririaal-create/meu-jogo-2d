"""Percurso pela ponte e pelas duas trilhas, com recarga offline."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":852,"height":393},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(18000)
 a.goto(sys.argv[1],timeout=45000)
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,condition):
  a.keyboard.down(k)
  try:a.wait_for_function(condition)
  finally:a.keyboard.up(k)
 def touch():
  expect(a.locator("#use")).to_have_text("Tocar a raiz")
  tap("Tocar a raiz")
 ev=a.evaluate
 try:
  tap("Pular abertura")
  a.wait_for_function("offline==='Offline pronto'",timeout=45000)
  a.keyboard.down("Space")
  walk("d","p.x>=812")
  walk("s","p.y>=464")
  a.keyboard.up("Space")
  touch()
  tap("Despertar a raiz")
  assert ev("p.grove===1")
  c.set_offline(True)
  assert a.reload().from_service_worker
  assert ev("p.grove===1 && !rootNear()")
  print("Raiz do Sol e recarga offline OK",flush=True)
  a.keyboard.down("Space")
  walk("w","p.y<=345")
  walk("d","p.x>=1090")
  walk("w","p.y<=233")
  a.keyboard.up("Space")
  touch()
  old=ev("max()")
  tap("Libertar a raposa · +8 de vida máxima")
  assert ev("foxActive() && p.foxMode==='sun'")
  assert ev("[p.grove,max(),!!rootNear()]")==[3,old+8,False]
  assert a.reload().from_service_worker
  assert ev("[p.grove,max(),!!rootNear()]")==[3,old+8,False]
  tap("Mochila")
  tap("Mundo");tap("Crônicas de Elden")
  expect(a.locator("#card")).to_contain_text("Bênção das Raízes")
  print("Raiz da Lua, bônus único e diário OK",flush=True)
  assert not errors,errors
 except Exception:
  print(errors,ev("[p.x,p.y,p.hp,p.grove,p.dead]"))
  raise
 b.close()
