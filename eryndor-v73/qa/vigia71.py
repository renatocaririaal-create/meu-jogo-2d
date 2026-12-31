"""Do início de Elden até Ada a pé com duas entregas pendentes e falha de escrita."""
from playwright.sync_api import sync_playwright,expect
import sys
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium')
 a=b.new_page(viewport=dict(width=375,height=667),is_mobile=True,has_touch=True)
 errors=[]
 a.on('pageerror',lambda e:errors.append(str(e)))
 a.add_init_script("""if(!localStorage.elden71)localStorage.elden71=JSON.stringify({
 prologue:true,q:4,windowCase:3,semente71:1,dead:[],gold:37})""")
 a.goto(sys.argv[1])
 a.wait_for_function('last>0&&navigator.serviceWorker.controller')
 assert a.evaluate('p.dead.includes(4)')
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 for k,cond in [('d','p.x>=476'),('w','p.y<=320')]:
  a.keyboard.down(k);a.wait_for_function(cond);a.keyboard.up(k)
 for fail in (True,False):
  a.locator('#use').tap()
  expect(a.locator('#card')).to_contain_text('Resolver a janela')
  tap('Mostrar semente')
  tap('Vigia · −1 de dano recebido')
  if fail:a.evaluate("window.real=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')};true")
  tap('Confirmar Vigia')
  if fail:
   a.evaluate('Storage.prototype.setItem=window.real;true')
   assert a.evaluate('p.semente71===1&&p.windowCase===3')
  else:
   a.screenshot(path='/tmp/vigia71.jpg',quality=88)
   tap('Continuar')
   assert a.evaluate('p.semente71===3&&p.gold===37')
 a.reload()
 a.wait_for_function('last>0&&p.semente71===3')
 a.locator('#use').tap()
 for label in ['Lua','Folha','Gota']:tap(label)
 assert not errors,errors
 print('OK vitória antiga, falha, Vigia, recarga e enigma')
