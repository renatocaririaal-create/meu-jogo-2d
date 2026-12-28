"""Elden, Mirante, Porto e volta offline. Movimento pelos controles."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(45000)
 a.add_init_script("if(!localStorage.elden55)localStorage.elden55=JSON.stringify({prologue:true,lv:20,hp:480,herb:3,vale:{letter:3,resonance:10},pots:3,gold:56,party:true,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.elden55')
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
    print(name,ev('[p.vale.zone,p.x,p.y,p.routeKey,p.pennant,p.tide,p.gold]'))
    a.screenshot(path='/tmp/'+name+'.png')
 wait=a.wait_for_function
 def chart():
    tap("Mochila");tap("Mundo");tap("Mapa das estradas")
 def mark(dest):
    chart();shot("mapa54");tap("Escolher destino");shot("lista54");tap(dest)
 try:
    assert ev("p.vale.resonance===10")
    mark("Mirante")
    wait("p.routeKey==='vista'")
    shot("eld54")
    cross("s",7);move("s","p.y>=308")
    shot("estr54")
    move("d","p.x>=826")
    move("s","p.y>=445")
    wait("!p.routeKey")
    shot("mir54")
    tap("Mirante");tap("Examinar bandeira");tap("Marcar Luz no mapa")
    wait("p.pennant===1&&p.routeKey==='watch'")
    c.set_offline(True)
    assert a.reload().from_service_worker
    wait("last>0&&p.routeKey==='watch'")
    shot("volta54")
    move("w","p.y<=312")
    move("a","!!crossing");wait("!crossing&&p.harbor")
    tap("Falar • Inês");tap("Aceitar • Maré de Âmbar")
    for x in [248,470,680]:
        move("d",f"p.x>={x}");tap("Acender lanterna")
    move("s","p.y>=389");move("d","p.x>=727")
    shot("luz54")
    tap("Falar • Luz");tap("Canal sul")
    assert ev("p.pennant===1")
    tap("Responder de novo");tap("Canal norte");tap("Marcar botica")
    assert ev("p.pennant===2&&p.routeKey==='apothecary'")
    move("w","p.y<=350")
    move("d","p.x>=902||dist(p,crab)<42")
    wait("crab.warn>0")
    shot("casco54")
    a.keyboard.press("q");a.keyboard.down("Space")
    try:wait("p.tide===2")
    finally:a.keyboard.up("Space")
    move("a","p.x<=322");move("w","p.y<=318")
    wait("!p.routeKey")
    tap("Falar • Nilo");shot("botica56");tap("Poção • 6")
    assert ev("p.gold===50&&p.pots===4")
    mark("Praça de Elden")
    cross("a",7)
    move("d","p.x>=549")
    cross("w",0)
    move("w","p.y<=363")
    wait("!p.routeKey")
    assert a.reload().from_service_worker
    wait("last>0")
    assert ev("p.tide===2&&p.pennant===2&&p.gold===50&&p.vale.resonance===10&&!p.routeKey")
    assert old==ev("localStorage.elden55") and not errors,errors
    print("OK • rota, sinal, combate, preço, persistência e retorno")
 except Exception:
    shot("falha54")
    print(ev("[$('use').textContent,$('card').innerText.slice(-180),nextGate()]"))
    raise
