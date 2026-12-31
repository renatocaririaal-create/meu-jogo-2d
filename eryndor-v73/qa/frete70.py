"""Frete com o canal fechado. Percurso pelos caminhos de terra."""
import sys,os
url,v=sys.argv[1:3]
key='elden68' if v=='69' else 'elden69'
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',**(dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}))
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(60000)
 a.add_init_script("if(!localStorage."+key+")localStorage."+key+"=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,watch:{resin:2},pots:3,gold:56,armor:2,blade:2,tide:3,lamps:7,channel:0,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.'+key)
 a.wait_for_function('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:a.wait_for_function(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    a.wait_for_function(f'!crossing&&p.vale.zone==={z}')
 def shot(name):
    a.wait_for_timeout(45)
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.tide,p.buoy70]'))
    a.screenshot(path='/tmp/'+name+v+'.jpg',quality=87)
 wait=a.wait_for_function
 cross("s",7)
 move("s","p.y>=307");move("a","!!crossing");wait("!crossing&&p.harbor")
 move("d","p.x>=974");move("w","p.y<=313")
 tap("Recolher boia");tap("Guardar boia")
 assert ev("p.buoy70===1")
 move("a","!!crossing");wait("!crossing&&p.vale.zone===7")
 move("d","p.x>=549");cross("w",0)
 move("w","p.y<=342");move("a","p.x<66")
 tap("Costa de Lúmen");wait("p.coast")
 move("a","p.x<=501")
 def offer():
    tap("Falar • Dina");tap("Sino das Andorinhas");tap("Frete · +60 moedas")
 offer()
 ev("""()=>{const store=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){
 if(k==='elden70'&&JSON.parse(v).buoy70===3&&!window.blocked){
   window.blocked=true; throw new DOMException('Disco cheio','QuotaExceededError')
 }
 store.call(this,k,v)}}""")
 tap("Confirmar Frete")
 assert ev("window.blocked&&p.gold===56&&p.buoy70===1&&JSON.parse(localStorage.elden70).buoy70===1")
 shot("falha")
 offer();tap("Confirmar Frete")
 assert ev("p.buoy70===3&&p.gold===116&&p.pots===3&&p.channel===0")
 assert "Falha ao salvar" not in a.locator("#toast").inner_text()
 shot("frete")
 c.set_offline(True);assert a.reload().from_service_worker;wait("last>0&&p.coast")
 tap("Falar • Dina");tap("Sino das Andorinhas");tap("Voltar")
 assert ev("p.gold===116&&p.buoy70===3&&p.channel===0&&localStorage.elden69") == old
 assert not errors,errors
 print("OK")
