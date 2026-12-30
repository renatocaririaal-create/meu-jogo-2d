"""Elden → Pinheiros → Elden, só comandos de jogo. Entrega offline."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(35000)
 before=len(sys.argv)>3
 a.add_init_script("let state59=453;Math.random=()=>((state59=Math.imul(state59,1664525)+1013904223>>>0)/4294967296);if(!localStorage.elden58)localStorage.elden58=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,channel:3,pots:3,gold:56,party:true,time:9})".replace("elden58","elden57" if before else "elden58"))
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 key="localStorage.elden57" if before else "localStorage.elden58"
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
 def shot(name):
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.gold,p.post59,localBeasts().map(e=>[e.id,Math.round(dist(e,p)),Math.round(e.warn*100)])]'))
    a.screenshot(path='/tmp/'+name+('58' if before else '59')+'.jpg',quality=87)
 assert ev("p.lv===20&&p.party&&p.channel===3")
 cross("s",7)
 move("s","p.y>=585")
 move("a","p.x<=252");shot("posto")
 if not before:
    if ev("cartNear59()"):tap("Correio e caravana")
    tap("Falar • Dália");shot("pedido");tap("Aceitar entrega")
    assert ev("p.post59===1")
 cross("a",6);shot("entrada")
 move("a","p.x<=900");tap("Santuário");tap("Acender pedra")
 move("w","p.y<=345");shot("trilha")
 move("a","p.x<=839");shot("toca")
 move("a","p.x<=799");shot("lobo")
 move("w","p.y<=290");shot("bolsa")
 if not before:
    assert ev("p.den59&&p.company.beasts[3].hp>0&&dist(p,p.company.beasts[3])<89")
    life=ev("p.company.beasts[3].hp")
 a.keyboard.press('q');a.keyboard.down('Space')
 a.wait_for_timeout(2100);a.keyboard.up('Space');shot("ataque")
 if not before:
    assert ev("p.company.beasts[3].hp")<life
    print("Vida do lobo",life,ev("p.company.beasts[3].hp"))
    tap("Bolsa postal");shot("carta");tap("Recolher a bolsa")
    assert ev("p.post59===2")
    c.set_offline(True);assert a.reload().from_service_worker
    wait("last>0&&p.post59===2")
 move("s","p.y>=478");cross("d",7)
 move("d","p.x>=228");shot("volta")
 if not before:
    if ev("cartNear59()"):tap("Correio e caravana")
    tap("Falar • Dália");shot("entrega");tap("Entregar a bolsa")
    assert ev("p.post59===3")
    assert ev("cartCost59()===8")
    if ev("cartNear59()"):tap("Correio e caravana")
    tap("Falar • Dália");shot("fim");tap("Voltar")
 move("d","p.x>=550");cross("w",0);move("w","p.y<=417")
 if not before:
    assert a.reload().from_service_worker
    wait("last>0&&p.post59===3")
    assert ev("p.watch.marks===2&&p.channel===3")
 assert ev(key)==old and not errors,errors
 print("OK")
