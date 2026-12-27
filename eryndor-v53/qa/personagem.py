"""Personalização em save existente com recarga offline."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2])
    page=browser.new_page(viewport=dict(width=393,height=740),has_touch=True)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.set_default_timeout(10000)
    page.add_init_script("""if(!localStorage.elden53)localStorage.elden53=JSON.stringify({
        lv:24,xp:10,hunt:3,gold:200,vocation:'Guardião',blade:2,armor:1,items:{Runa:1}})""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    page.wait_for_function("last>0 && navigator.serviceWorker.controller")
    def tap(name):
        page.get_by_role('button',name=name,exact=True).tap()
    def status():
        return page.evaluate('[p.lv,p.xp,p.hunt,p.gold,p.vocation,p.items,p.blade,p.armor]')
    before=status()
    assert page.evaluate("g===ctx")
    old=page.evaluate('face.toDataURL()')
    tap('Personalizar personagem')
    page.locator('#nickname').fill('Luz da Lua')
    for label in ['Corte','Corte','Cabelo','Pele','Capa']:
        frame=page.evaluate('preview.toDataURL()')
        tap(label+' seguinte')
        assert frame!=page.evaluate('preview.toDataURL()')
    assert page.evaluate('card.scrollWidth<=card.clientWidth')
    tap('Salvar visual')
    assert old!=page.evaluate('face.toDataURL()')
    tap('Mochila')
    tap("Herói");tap('Personagem')
    tap('Capa seguinte')
    tap('Voltar')
    assert page.evaluate('p.profile.cape===1')
    page.context.set_offline(True)
    assert page.reload().from_service_worker
    page.wait_for_function("last>0")
    assert status()==before
    assert page.evaluate("p.profile.name==='Luz da Lua' && p.profile.cut===2 && p.profile.cape===1 && p.profile.hair===1 && p.profile.skin===1")
    assert not errors,errors
    print('OK • aparência, cancelamento, save antigo e offline')
    browser.close()
