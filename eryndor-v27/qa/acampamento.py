"""Exercita arte local, fogueira e persistência sem conexão."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=393,height=740),has_touch=True)
    errors=[]
    page.on("pageerror",lambda exc:errors.append(str(exc)))
    page.add_init_script("""if(!localStorage.elden27)localStorage.elden27=JSON.stringify({
      lv:24,hp:80,gold:37,time:21,items:{Runa:1},x:834,y:340,
      vale:{zone:1,days:2,letter:2,route:0,victories:3,ring:true}})""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    page.wait_for_function("last>0 && forestReady && valeLayer && navigator.serviceWorker.controller")
    assert page.evaluate('dark()===1 && asterArt.naturalWidth===900')
    page.keyboard.down('d')
    try:page.wait_for_function('p.x>=904')
    finally:page.keyboard.up('d')
    def tap(name):
        page.get_by_role('button',name=name,exact=True).tap()
    tap('Acampar')
    tap('Voltar')
    assert page.evaluate('p.hp===80 && p.vale.days===2')
    tap('Acampar')
    tap('Descansar até amanhecer')
    assert page.evaluate('p.hp===max() && dark()===0 && p.vale.days===3')
    page.context.set_offline(True)
    assert page.reload().from_service_worker
    page.wait_for_function("last>0 && forestReady && valeLayer")
    assert page.evaluate('p.vale.days===3 && p.vale.letter===2 && p.vale.ring && p.gold===37 && p.items.Runa===1 && p.hp===max()')
    assert not errors,errors
    print('OK • acampamento, amanhecer, arte e progresso offline')
    b.close()
