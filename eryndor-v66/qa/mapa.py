"""Rotas, toque livre, troca de etapa e migração. Movimento só por teclas."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden21)localStorage.elden21=JSON.stringify({prologue:true,gold:37})')
 a.goto(sys.argv[1],timeout=50000)
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden21")
  n=ev("blocks.length")
  tap("Mochila");tap("Mundo");tap("Mapa de Elden")
  tap("Mina")
  a.screenshot(path="/tmp/map22.png")
  assert ev("blocks.length")==n
  assert ev("""()=>atlasStops.every(r=>{
   const path=pathToMark(r);
   return path.length&&dist(path.at(-1),r)<15&&path.slice(1).every((v,i)=>walkableLine(path[i],v))
  })""")
  assert ev("""()=>{const v=pathToMark(atlasStops[6]);return v.some((r,i)=>i>0&&v[i-1].x<=625&&r.x>=625&&r.y>=300&&r.y<=390)}""")
  assert ev("card.scrollWidth<=card.clientWidth+1")
  a.locator("#atlasView").tap(position={"x":130,"y":93})
  expect(a.locator("#atlasNote")).to_contain_text("Meu destino")
  tap("Seguir trilha")
  assert ev("Number.isFinite(p.pin.x)")
  a.keyboard.press("m")
  tap("Apagar trilha")
  assert ev("!p.pin")
  a.set_viewport_size(dict(width=852,height=393))
  a.keyboard.press("m")
  tap("Fita 999")
  expect(a.locator("#atlasNote")).to_contain_text("Ponte")
  tap("Raízes")
  a.screenshot(path="/tmp/map22wide.png")
  tap("Seguir trilha")
  assert ev("p.pin==='roots'")
  c.set_offline(True)
  assert a.reload().from_service_worker
  assert ev("p.pin==='roots' && trackedPoint(p.pin).bit===1")
  a.keyboard.down("Space")
  walk("d","p.x>=813")
  walk("s","p.y>=465")
  a.keyboard.up("Space")
  tap("Tocar a raiz");tap("Despertar a raiz")
  a.wait_for_function("trackedPoint(p.pin)?.bit===2 && trailGrid.key==='1111,229'")
  assert ev("localStorage.elden21")==old
  assert not errors,errors
  print("OK • 10 rotas, toque, cancelamento, ponte, recarga offline e segunda raiz")
 except Exception:
  print(errors,ev("[p.x,p.y,p.pin,blocks.length]"),flush=True)
  raise
 b.close()
