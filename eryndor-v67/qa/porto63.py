"""Praça → Estradas → Âmbar, para a entrega da pérola. Sem alterar posição."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(30000)
 a.add_init_script("if(!localStorage.elden61)localStorage.elden61=JSON.stringify({prologue:true,lv:20,hp:240,tide:2,vow:'mira',q:4,lamps:7,items:{'Pérola da maré':1},pots:3,gold:56,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.elden61')
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap(timeout=6000)
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 move('s','!!crossing');wait('!crossing&&p.vale.zone===7')
 move('s','p.y>=307');move('a','!!crossing');wait('!crossing&&p.harbor')
 tap('Falar • Inês')
 tap('Receber 75 moedas e broche')
 msg=a.locator('#toast').inner_text()
 print(msg)
 assert ('1,6 s' if sys.argv[3]=='63' else '2 s') in msg
 a.screenshot(path='/tmp/ines'+sys.argv[3]+'.jpg',quality=88)
 c.set_offline(True)
 assert a.reload().from_service_worker
 wait("last>0")
 assert ev("p.tide===3&&quantity('Broche de Âmbar')===1&&p.gold===131")
 tap('Falar • Inês')
 assert 'Receber 75' not in a.locator('#card').inner_text()
 tap('Voltar')
 a.keyboard.press('q')
 assert ev("magic>0&&magic<=1.6")
 move("a","!!crossing");wait('!crossing&&p.vale.zone===7')
 assert old==ev("localStorage.elden61") and not errors
 print('OK Inês, recarga, prêmio único e retorno')
