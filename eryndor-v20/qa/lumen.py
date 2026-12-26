"""Perfil preparado após a mina. Nenhuma alteração de posição durante o percurso."""
from playwright.sync_api import sync_playwright,expect
import sys
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2])
    page=browser.new_page(viewport={"width":852,"height":393},has_touch=True,device_scale_factor=3)
    page.set_default_timeout(35000)
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.add_init_script("""if (!localStorage.elden20) localStorage.elden20=JSON.stringify({
        q:4,caveQuest:3,items:{"Runa do eco":1},party:true,gold:443,dead:[4]})""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    def walk(key,condition):
        page.keyboard.down(key)
        try: page.wait_for_function(condition)
        finally: page.keyboard.up(key)
    use=page.locator("#use")
    page.wait_for_function("navigator.serviceWorker.controller != null")
    walk("a","p.x<64")
    expect(use).to_have_text("Costa de Lúmen")
    use.tap()
    page.wait_for_function("p.coast && coastLayer!==null")
    walk("a","p.x<207")
    expect(use).to_have_text("Examinar farol")
    use.tap()
    page.get_by_text("Acender o farol", exact=True).tap()
    expect(page.locator("#task")).to_contain_text("Farol aceso")
    print("Farol aceso",page.evaluate("coastLayer.width*coastLayer.height*4"),flush=True)
    page.context.set_offline(True)
    assert page.reload().from_service_worker
    expect(use).to_have_text("Observar o mar")
    page.screenshot(path="/tmp/farol.png")
    walk("d","p.x>874")
    expect(use).to_have_text("Voltar a Elden")
    use.tap()
    page.wait_for_function("!p.coast && !coastLayer")
    walk("d","p.x>315")
    page.wait_for_function("JSON.parse(localStorage.elden20).x>315")
    assert page.reload().from_service_worker
    assert page.evaluate("!p.coast && p.beacon && p.gold===443 && p.party && quantity('Runa do eco')===1 && p.x>315")
    assert not errors,errors
    print("OK • retorno a Elden e duas recargas offline")
    browser.close()
