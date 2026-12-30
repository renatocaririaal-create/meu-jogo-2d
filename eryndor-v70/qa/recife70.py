"""Praça → Estradas → Âmbar, após a entrega da pérola. Sem alterar posição."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(60000)
 a.add_init_script("if(!localStorage.elden57&&!localStorage.elden70)localStorage.elden57=JSON.stringify({prologue:true,lv:20,hp:240,tide:3,lamps:7,items:{'Broche de Âmbar':1},pots:3,gold:56,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.elden57')
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap(timeout=6000)
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
    print(k,cond,ev("[p.x,p.y,p.harbor]"))
 def report(name):
    print(name,ev('[p.x,p.y,p.hp,p.lens58,p.pots,potionPower(),p.gold]'))
 def disk_fail():
    ev("""()=>{window.originalWrite=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){
          if(key==='elden70')throw new DOMException('Teste','QuotaExceededError');
          return originalWrite.call(this,key,value)
       }}""")
 def disk_ok():ev("()=>{Storage.prototype.setItem=originalWrite}")
 print("Cache",ev("caches.keys()"))
 report("Praça")
 assert ev("p.lens58===0&&potionPower()===50")
 move('s','!!crossing');wait('!crossing&&p.vale.zone===7')
 move('s','p.y>=307');move('a','!!crossing');wait('!crossing&&p.harbor')
 move('d','p.x>=1020');move('s','p.y>=390')
 report("Lente")
 tap("Examinar destroços");tap("Voltar")
 assert ev("p.lens58===0")
 tap("Examinar destroços");disk_fail();tap("Guardar a lente")
 assert ev("!saved&&p.lens58===0&&p.pots===3")
 disk_ok();report("Falha na retirada")
 tap("Examinar destroços");tap("Guardar a lente")
 assert ev("p.lens58===1")
 move("a","p.x<=731")
 tap("Falar • Luz");disk_fail();tap("Sinalizar o recife")
 assert ev("!saved&&p.lens58===1&&p.pots===3&&JSON.parse(localStorage.elden70).lens58===1")
 disk_ok();report("Falha na escolha")
 tap("Falar • Luz")
 a.screenshot(path="/tmp/decisao70.jpg")
 tap("Sinalizar o recife")
 report("Recife")
 assert ev("p.lens58===3&&p.pots===4&&potionPower()===55")
 c.set_offline(True);assert a.reload().from_service_worker;wait("last>0")
 tap("Falar • Luz")
 assert "alga verde" in a.locator("#card").inner_text()
 assert a.get_by_role("button",name="Sinalizar o recife").count()==0
 tap("Voltar");disk_fail();a.locator("#quickHeal").tap()
 assert ev("!saved&&p.pots===4&&p.hp===240&&p.lens58===3")
 disk_ok();report("Falha na cura")
 a.locator("#quickHeal").tap();report("Cura")
 assert ev("p.pots===3&&p.hp===295&&p.lens58===3")
 move("d","p.x>=1018");assert ev("!portTarget()")
 a.screenshot(path="/tmp/recife70.jpg")
 move("w","p.y<=312")
 assert ev("portTarget()?.buoy&&p.buoy70===0&&p.lens58===3")
 tap("Recolher boia");tap("Voltar")
 assert ev("p.buoy70===0&&p.lens58===3")
 tap("Recolher boia");tap("Guardar boia")
 assert ev("!portTarget()&&p.buoy70===1&&p.lens58===3&&potionPower()===55")
 print("Boia independente",ev("[p.buoy70,p.lens58,potionPower()]"))
 move("a","p.x<=335")
 tap("Falar • Nilo");tap("Poção • 8")
 assert ev("p.pots===4&&p.hp===295&&p.gold===48&&p.lens58===3")
 assert a.reload().from_service_worker;wait("last>0")
 report("Compra e reabertura")
 assert ev("p.pots===4&&p.hp===295&&p.gold===48&&p.lens58===3&&p.tide===3&&p.buoy70===1&&potionPower()===55")
 assert old==ev("localStorage.elden57") and not errors,errors
 print("OK")
