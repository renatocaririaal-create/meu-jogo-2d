"""Caminhada e pesca pelos controles."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden27)localStorage.elden27=JSON.stringify({prologue:true,gold:37})')
 a.goto(sys.argv[1],timeout=50000)
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden27")
  base=ev("max()")
  tap("Mochila");tap("Mundo");tap("Mapa de Elden");tap("Pesca");tap("Seguir trilha")
  walk("d","p.x>=563")
  walk("s","p.y>=430")
  tap("Pescar");tap("Lançar linha")
  def pull(lo,hi):
   a.wait_for_function(f"""()=>{{let n=parseFloat($('floatMark').style.left);return n>{lo}&&n<{hi}}}""")
   tap("Puxar")
  pull(75,80)
  assert ev("p.fishBook===0")
  tap("Tentar de novo")
  for i,n in enumerate([30,69,48,48]):
   pull(n-5,n+3)
   tap("Soltar no rio")
   assert ev("p.fishBook")==min(i+1,3)
   if i==0:
    c.set_offline(True)
    assert a.reload().from_service_worker
    tap("Pescar")
   if i<3:tap("Praticar" if i==2 else "Lançar linha")
  assert a.reload().from_service_worker
  assert ev("max()")==base+5 and ev("p.fishBook===3&&localStorage.elden27")==old
  assert not errors,errors
  print("OK caminhada, erro, três espécies, treino, bônus único e retorno offline")
 except Exception:
  print(errors,ev("[p.x,p.y,p.fishBook,$('card').innerText]"))
  raise
 b.close()
