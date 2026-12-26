"""Viagem, economia e recompensa persistente da Rota da Lua."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=393,height=740),has_touch=True)
    page.set_default_timeout(20000)
    errors=[]
    page.on('pageerror',lambda exc:errors.append(str(exc)))
    page.add_init_script("""if(!localStorage.elden26)localStorage.elden26=JSON.stringify({
      lv:24,hp:380,gold:8,pots:1,profile:{name:'Luz'},vale:{letter:3,route:2,victories:15,steel:2,rune:2,ring:true,sun:true}})""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    ev=page.evaluate
    def tap(name):
        page.get_by_role('button',name=name,exact=True).tap()
    def walk(x):
        key='d' if ev('p.x')<x else 'a'
        page.keyboard.down(key)
        try:page.wait_for_function('p.x'+('>=' if key=='d' else '<=')+str(x))
        finally:page.keyboard.up(key)
    page.wait_for_function("last>0 && marketLoaded && navigator.serviceWorker.controller")
    ev('valeMove(1,2180)')
    tap('Lira');tap('Comprar poção • 8')
    tap('Lira');tap('Comprar poção • 8')
    assert ev('p.gold===0 && p.pots===2')
    walk(2370);tap('Tova');tap('Aceitar • Rota da Lua')
    assert ev('valeFoes.length===2')
    for x,i in [(2610,4),(2940,5)]:
        walk(x)
        page.keyboard.down(' ')
        try:page.wait_for_function('hasWin('+str(i)+')')
        finally:page.keyboard.up(' ')
        if i==4:
            ev('save()')
            page.context.set_offline(True)
            assert page.reload().from_service_worker
            page.wait_for_function('last>0 && marketLoaded')
            assert ev('valeFoes.length===1 && valeFoes[0].id===5')
    walk(2390)
    tap('Tova');tap('Receber Frasco Estelar')
    tap('Tova')
    assert page.get_by_text('Receber Frasco Estelar').count()==0
    tap('Voltar');tap('Mochila')
    assert page.locator('.starBottle').count()==1
    hp=ev('p.hp')
    tap('Poção × 2')
    assert ev('p.hp')==hp+75
    assert page.reload().from_service_worker
    page.wait_for_function('last>0 && marketLoaded')
    assert ev('p.pots===1 && p.vale.fair===2 && !valeFoes.length && talentPoints()===0 && secretPath()==="Oráculo Solar" && p.profile.name==="Luz"')
    ev('valeMove(0,320,355)')
    assert ev('p.x===320 && !p.vale.zone')
    assert not errors,errors
    print('OK • compra, saldo, combate, cura, recompensa única e recarga offline')
    b.close()
