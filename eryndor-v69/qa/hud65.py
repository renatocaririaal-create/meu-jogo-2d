"""Elden → guia do bilhete → Vila do Trevo. Sem mover o personagem por código."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium')
 a=b.new_page(is_mobile=True,has_touch=True,viewport=dict(width=350,height=660))
 errs=[]
 a.on('pageerror',lambda e:errs.append(str(e)))
 a.add_init_script("if(!localStorage.elden65)localStorage.elden65=JSON.stringify({wind65:1,prologue:true,lv:18,hp:420})")
 a.goto(sys.argv[1])
 wait=a.wait_for_function
 wait("last>0")
 def walk(k,goal):
  a.keyboard.down(k)
  try:wait(goal)
  finally:a.keyboard.up(k)
 def tap(name):a.get_by_role("button",name=name,exact=True).tap(timeout=3500)
 def shot(name):
  print(name,a.evaluate('[p.x,p.y,p.wind65,p.routeKey,document.body.scrollWidth,$("task").innerText]'))
  a.screenshot(path='/tmp/ui65'+name+'.jpg',quality=87)
 walk("s","!!crossing");wait("!crossing&&p.vale.zone===7")
 walk("s","p.y>=310");shot("norte")
 a.locator("#task").tap();shot("mapa")
 tap("Guiar até o Trevo");wait("p.routeKey==='trevo65'")
 walk("d","!!crossing");wait("!crossing&&p.vale.zone===1&&!p.routeKey")
 walk("d","p.x>=154");shot("iara")
 assert not errs,errs
 assert a.evaluate("document.body.scrollWidth<=350&&$('task').innerText.includes('Iara')")
