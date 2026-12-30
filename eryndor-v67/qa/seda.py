"""Cenário isolado com baú antigo, tela pequena e bônus acumulados."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=320,height=568),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(25000)
 a.add_init_script("if(!localStorage.elden51)localStorage.elden51=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,x:390,y:461,vale:{zone:9,fair:2},ridge:{chest:true},windowCase:5,pots:3,gold:56,party:true,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.elden51')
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
    a.wait_for_timeout(190)
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.watch.resin,p.ridge.matron]'))
    a.screenshot(path='/tmp/'+name+'.png')
 wait=a.wait_for_function
 assert ev("potionPower()===85&&!valeFoes.length")
 tap("Prisma do poente");tap("Direita")
 move("d","p.x>=649")
 tap("Prisma da nascente");tap("Cima")
 move("w","p.y<=260")
 tap("Casulo");tap("Dividir o antídoto");tap("Voltar")
 move("d","p.x>=744")
 tap("Baú")
 assert ev("p.gold===56&&potionPower()===100&&p.ridge.silk")
 assert ev("""()=>{
    const spider=ridgeFoe(3,p.x,p.y);
    spider.wait=0;ridgeAI(spider,.01);ridgeAI(spider,.9);
    if(venom!==2||web!==2)return false;
    ridgeHit(true,80);
    p.hp=max()-120;
    return !web&&drinkPotion()===100&&p.pots===2;
 }""")
 assert old==ev("localStorage.elden51") and not errors,errors
 print("OK • baú antigo, infusão, veneno e pulso")
