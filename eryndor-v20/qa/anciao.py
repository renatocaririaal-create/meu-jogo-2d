"""Contrato de Bram em partida existente, morte, vitória e entrega offline."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=393,height=740),has_touch=True)
    page.set_default_timeout(20000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.add_init_script("""if(!localStorage.elden20)localStorage.elden20=JSON.stringify({
      lv:24,hp:1,gold:8,x:2000,y:341,vale:{zone:1,fair:2,letter:3,route:2,victories:63,steel:2,rune:2,ring:true,sun:true}})""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    ev=page.evaluate
    def tap(name):
        page.get_by_role('button',name=name,exact=True).tap()
    page.wait_for_function("last>0 && typeof mossGuardian==='function' && navigator.serviceWorker.controller")
    assert ev('valeFoes.length===0')
    tap('Bram');tap('Aceitar caçada')
    assert ev('valeFoes.length===1 && valeFoes[0].id===6')
    ev('p.x=2780')
    page.wait_for_function('p.x===2190 && p.hp===max()')
    assert ev('p.vale.moss===1 && p.gold===8 && !hasWin(6)')
    page.context.set_offline(True)
    assert page.reload().from_service_worker
    page.wait_for_function("last>0 && valeFoes.length===1")
    ev('p.x=2780')
    page.keyboard.down(' ')
    try:
        page.wait_for_function('hasWin(6)')
    finally:
        page.keyboard.up(' ')
    assert ev('p.gold===8 && talentPoints()===0 && p.vale.fair===2')
    assert page.reload().from_service_worker
    page.wait_for_function("last>0")
    ev('p.x=2000')
    tap('Bram');tap('Receber 90 moedas')
    assert page.reload().from_service_worker
    page.wait_for_function("last>0")
    tap('Bram')
    assert page.get_by_text('Receber 90 moedas').count()==0
    assert ev('p.gold===98 && p.vale.moss===2 && !valeFoes.length && secretPath()==="Oráculo Solar"')
    assert not errors,errors
    print('OK • contrato, derrota e resgate, vitória e entrega única offline')
    b.close()
