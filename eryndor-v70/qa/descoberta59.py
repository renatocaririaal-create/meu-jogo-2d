"""Pinheiros sem aceitar a missão, ida e volta com controles reais."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(35000)
 a.add_init_script("let state59=453;Math.random=()=>((state59=Math.imul(state59,1664525)+1013904223>>>0)/4294967296);if(!localStorage.elden58)localStorage.elden58=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,channel:3,pots:3,gold:56,party:true,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 key="localStorage.elden58"
 old=ev(key)
 a.wait_for_function('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:a.wait_for_function(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    a.wait_for_function(f'!crossing&&p.vale.zone==={z}')
 wait=a.wait_for_function
 def report(name):
    print(name,ev('[p.vale.zone,p.x,p.y,p.post59,cartCost59(),p.gold]'))
 def dalia():
    if ev('cartNear59()'):tap('Correio e caravana')
    tap("Falar • Dália")
 def disk_fail():
    ev("""()=>{window.originalWrite=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){
          if(key==='elden60')throw new DOMException('Teste','QuotaExceededError');
          return originalWrite.call(this,key,value)
       }}""")
 def disk_ok():ev("()=>{Storage.prototype.setItem=originalWrite}")
 def reopen(stage):
    assert a.reload().from_service_worker
    wait(f"last>0&&p.post59==={stage}")
    report("Reabertura")
 report("Praça")
 assert ev('p.post59===0&&cartCost59()===10')
 cross("s",7)
 move("s","p.y>=585")
 cross("a",6)
 move("w","p.y<=292")
 move("a","p.x<=800")
 report("Bolsa")
 tap("Bolsa postal")
 assert 'marca do correio' in a.locator('#card').inner_text()
 tap("Voltar")
 assert ev('atBag59()&&p.post59===0')
 tap("Bolsa postal");disk_fail();tap("Recolher a bolsa")
 assert ev('!saved&&atBag59()&&p.post59===0')
 disk_ok();report("Falha na coleta")
 tap("Bolsa postal");tap("Recolher a bolsa")
 c.set_offline(True)
 reopen(2)
 assert ev('p.post59===2&&!atBag59()')
 move("s","p.y>=478");cross("d",7)
 move("d","p.x>=235")
 report("Posto")
 dalia();tap("Voltar")
 assert ev('p.post59===2&&cartCost59()===10')
 dalia();disk_fail();tap("Entregar a bolsa")
 assert ev('!saved&&p.post59===2&&cartCost59()===10&&JSON.parse(localStorage.elden60).post59===2')
 disk_ok();report("Falha na entrega")
 dalia();tap("Entregar a bolsa")
 reopen(3)
 assert ev('p.post59===3&&cartCost59()===8')
 report("Entrega")
 dalia()
 assert 'A resposta' in a.locator('#card').inner_text()
 assert a.get_by_role('button',name='Entregar a bolsa').count()==0
 a.screenshot(path='/tmp/epilogo59.jpg')
 tap("Voltar")
 assert ev("cartCost59()===8&&p.gold===56&&p.pots===3")
 assert ev(key)==old and not errors,errors
 print("OK")
