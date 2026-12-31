"""Prova de Yara por toque e teclado, sem alterar a posição do herói."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden33)localStorage.elden33=JSON.stringify({prologue:true,gold:37,party:true,lv:5,hp:180,armor:2,blade:2,pots:2})')
 a.goto(sys.argv[1],timeout=50000)
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden33")
  tap("Mochila");tap("Mundo");tap("Mapa de Elden");tap("Prova de Yara");tap("Seguir trilha")
  assert ev("trackedPoint(p.pin).id==='yara'")
  walk("s","p.y>=402");walk("d","p.x>=473")
  tap("Falar • Yara");tap("Aceitar prova")
  walk("w","p.y<=345");walk("d","p.x>=710")
  a.wait_for_function("enemies[0].warn>.42")
  walk("s","p.y>=388")
  a.wait_for_function("p.fieldTrial===1")
  walk("d","p.x>=775")
  a.wait_for_function("enemies[1].warn>.48 && dist(p,enemies[1])<83")
  a.keyboard.press("q")
  a.screenshot(path="/tmp/pulso.png")
  assert ev("p.fieldTrial===3 && trackedPoint(p.pin).id==='yara'")
  a.keyboard.down("Space")
  a.wait_for_function("p.dead.includes(1)")
  a.screenshot(path="/tmp/crista.png")
  a.keyboard.up("Space")
  walk("w","p.y<=345");walk("a","p.x<=475");walk("s","p.y>=402")
  tap("Falar • Yara");tap("Aprender Passo de Folha")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden33")==old
  assert ev("p.fieldTrial===4 && !trackedPoint('trial') && !p.pin")
  tap("Falar • Yara")
  assert not a.get_by_text("Aprender Passo de Folha",exact=True).count()
  tap("Voltar")
  assert ev("()=>{magic=1;trialStep(1,enemies[0]);return Math.abs(magic-.2)<1e-6}")
  assert not errors,errors
  print("OK V33 → V41, trilha, esquiva, interrupção, entrega única, offline e recarga")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,n:p.fieldTrial,near:near?.name,use:$('use').textContent})"),errors)
  b.close()
