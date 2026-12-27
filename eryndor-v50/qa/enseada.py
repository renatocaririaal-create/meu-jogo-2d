"""Elden, canoa, travessia direta e retorno. Apenas comandos de jogo."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),has_touch=True,is_mobile=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:(print(str(e)),errors.append(str(e))))
 a.set_default_timeout(30000)
 a.add_init_script("if(!localStorage.elden49)localStorage.elden49=JSON.stringify({prologue:true,lv:8,hp:220,gold:137,bruma:{lights:3},party:true})")
 assert a.goto(sys.argv[1],timeout=60000).ok
 ev=a.evaluate
 old=ev("localStorage.elden49")
 wait=a.wait_for_function
 def tap(label):a.get_by_role('button',name=label,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def shot(name):
    print(name,ev("[p.channel,p.coast,p.harbor,p.x,p.y,pilot]"))
    a.screenshot(path='/tmp/'+name+'.png')
 def sail(n):
    move("w","p.channel==="+str(n))
    assert ev("JSON.parse(localStorage.elden50).channel")==n
 try:
    wait("last>0&&navigator.serviceWorker.controller")
    assert ev("p.gold===137&&p.bruma.lights===3&&p.channel===0")
    move("a","p.x<65")
    tap("Costa de Lúmen")
    move("a","p.x<490")
    shot("cais50")
    tap("Falar • Dina");tap("Conduzir canoa")
    wait("pilot!==null")
    shot("inicio50")
    move("w","pilot.bump>0")
    shot("recife50")
    assert ev("p.channel===0&&p.gold===137")
    move('a','pilot.x<=.28')
    sail(1)
    tap("Sair da canoa");tap("Desembarcar")
    c.set_offline(True)
    assert a.reload().from_service_worker
    wait('last>0&&p.channel===1')
    tap("Falar • Dina");tap("Retomar sondagem")
    a.set_viewport_size(dict(width=852,height=393))
    move("d","pilot.x>=.87")
    shot('segunda50')
    sail(2)
    a.set_viewport_size(dict(width=393,height=710))
    move("a","pilot.x<=.22")
    shot('terceira50')
    sail(3)
    tap('Viajar para Âmbar')
    wait("!!crossing")
    shot('viagem50')
    wait("!crossing&&p.harbor&&!p.coast")
    shot('porto50')
    assert a.reload().from_service_worker
    wait("last>0&&p.channel===3&&p.harbor")
    move("a","p.x<=156")
    move("w","p.y<=353")
    tap("Falar • Inês")
    assert "Dina" in a.locator("#card").inner_text()
    tap("Aceitar • Maré de Âmbar")
    move("d","p.x>=410")
    move("s","p.y>=382")
    tap("Barca para Lúmen");tap("Viajar para Lúmen")
    wait("!crossing&&p.coast&&!p.harbor")
    move("d","p.x>875")
    tap("Voltar a Elden")
    wait("!p.coast&&!p.harbor")
    assert a.reload().from_service_worker
    wait("last>0&&p.tide===1&&p.channel===3&&!p.coast&&!p.harbor")
    assert ev("p.bruma.lights===3&&p.gold===137&&localStorage.elden49")==old
    assert not errors,errors
    print("OK migração, colisão, retomada offline, duas orientações, duas viagens e Inês")
 finally:print(ev('[p.x,p.y,p.channel,pilot,$("use").textContent,$("card").innerText.slice(0,90)]'),errors[:2])
