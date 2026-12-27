"""Dois destinos para a lanterna, a pé desde a praça."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden36)localStorage.elden36=JSON.stringify({prologue:true,gold:37,party:false,lv:5,hp:110,fieldTrial:4,armor:2,blade:2,pots:2})')
 r=a.goto(sys.argv[1],timeout=50000)
 assert r.ok and "V0.52" in a.title()
 print(r.status,a.title())
 choice=sys.argv[3]
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden36")
  walk("s","p.y>=402");walk("d","p.x>=447")
  a.screenshot(path="/tmp/yara37.png")
  tap("Falar • Yara");tap("A última lanterna");tap("Examinar o mapa");tap("Voltar")
  walk("w","p.y<=345");walk("d","p.x>=567")
  tap("Falar • Ivo");tap("Anotar a contagem")
  a.screenshot(path="/tmp/decisao.png")
  tap("Iluminar a ponte" if choice=="ivo" else "Iluminar a caçada")
  tap("Voltar")
  assert ev("p.lamp.choice")==choice
  walk("d","p.x>=625")
  a.screenshot(path="/tmp/ponte37-"+choice+".png")
  if choice=="ivo":
   assert ev("p.hp===130&&p.lamp.used")
   walk("a","p.x<=565");walk("d","p.x>=625")
   assert ev("p.hp===130")
   walk("a","p.x<=474");walk("s","p.y>=402")
   tap("Falar • Yara");tap("A última lanterna")
  else:
   assert ev("p.hp===110&&exposureBonus()===8")
   walk("d","p.x>=710")
   a.wait_for_function("enemies[0].warn>.4")
   walk("s","p.y>=380")
   a.wait_for_function("enemies[0].stunned>0")
   a.keyboard.down("Space")
   a.wait_for_function("p.lamp.used")
   a.keyboard.up("Space")
   a.screenshot(path="/tmp/golpe37.png")
   walk("w","p.y<=345");walk("a","p.x<=567")
   tap("Falar • Ivo")
  tap("Contar como a luz ajudou");tap("Voltar")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden36")==old
  assert ev("p.lamp.thanks&&p.lamp.used&&p.lamp.choice")==choice
  if choice=="ivo":
   tap("Falar • Yara")
   expect(a.locator("#card")).to_contain_text("Recuar também")
  else:
   tap("Falar • Ivo")
   expect(a.locator("#card")).to_contain_text("contei as voltas")
  tap("Voltar")
  # Passagem de um dia em isolamento após o percurso normal.
  assert ev("()=>{advanceValeDay();return save()}")
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("p.lamp.day<p.vale.days&&p.lamp.thanks&&p.lamp.choice")==choice
  assert ev("localStorage.elden36")==old
  assert not errors,errors
  print("OK percurso, escolha, efeito, reconciliação, memória offline",choice)
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,lamp:p.lamp,use:$('use').textContent})"),errors)
  b.close()
