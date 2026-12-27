"""Percurso real até a nascente com salvamento da versão anterior."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden38)localStorage.elden38=JSON.stringify({prologue:true,gold:37,party:false,lv:5,hp:180,fieldTrial:4,armor:2,blade:2,pots:2})')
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
  old=ev("localStorage.elden38")
  assert ev("p.spring===0 && !trackedPoint('spring')")
  walk("d","p.x>=710")
  a.wait_for_function("enemies[0].warn>.42")
  walk("w","p.y<=315")
  a.wait_for_function("p.spring===1")
  a.screenshot(path="/tmp/asas39.png")
  a.keyboard.down("Space")
  walk("d","p.x>=789")
  walk("w","p.y<=239")
  a.screenshot(path="/tmp/mata39.png")
  assert ev("!springReady()")
  a.keyboard.up("Space")
  tap("Mochila");tap("Mundo");tap("Mapa de Elden");tap("Olho da Mata");tap("Seguir trilha")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("p.spring===1 && p.pin==='spring' && p.fieldTrial===4")
  a.wait_for_function("springStill>.4")
  walk("w","p.y<=223")
  assert ev("springStill<.35")
  a.wait_for_function("springReady()")
  a.screenshot(path="/tmp/agua39.png")
  tap("Estender a mão")
  a.screenshot(path="/tmp/asa39.png")
  ev("""()=>{const b=$('card').querySelector('button');b.click();b.click()}""")
  assert ev("p.spring===2 && !p.pin && !springReady()")
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden38")==old
  assert ev("p.spring===2&&!trackedPoint('spring')&&JSON.parse(localStorage.elden56).spring===2")
  assert ev("()=>{dash();return Math.abs(dashDelay-2.1)<.001}")
  a.screenshot(path="/tmp/dash39.png")
  assert not errors,errors
  print("OK V38 → V41, salto, combate, mapa, pausa, bônus único e duas recargas offline")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,spring:p.spring,still:springStill,dead:p.dead})"),errors)
  b.close()
