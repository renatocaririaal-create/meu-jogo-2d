"""Percurso de controle em Elden. Perfil sintético com a semente ainda na mochila."""
import sys
from playwright.sync_api import sync_playwright


def medir(browser, url, escolha, estado):
    ctx = browser.new_context(viewport={"width": 375, "height": 667}, is_mobile=True, has_touch=True)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.set_default_timeout(12000)
    page.add_init_script("""if(!localStorage.elden71)localStorage.elden71=JSON.stringify({
        prologue:true,q:4,windowCase:3,semente71:1,dead:[1,2,3,4]})""")
    assert page.goto(url).ok
    wait, read = page.wait_for_function, page.evaluate

    def walk(key, until):
        page.keyboard.down(key)
        try:
            wait(until)
        finally:
            page.keyboard.up(key)

    def tap(label):
        page.get_by_role("button", name=label, exact=True).tap()

    try:
        wait("last>0 && navigator.serviceWorker.controller")
        assert read("[p.x,p.y,p.hp,p.semente71]") == [320,355,100,1]
        walk("d", "p.x>=476")
        walk("w", "p.y<=320")
        page.locator("#use").tap()
        tap("Mostrar semente")
        tap(escolha)
        nome = escolha.split()[0]
        tap("Confirmar " + nome)
        tap("Continuar")
        ctx.set_offline(True)
        assert page.reload().from_service_worker
        wait("last>0")
        assert read("[p.semente71,JSON.parse(localStorage.elden71).semente71]") == [estado,estado]
        walk("s", "p.y>=346")
        walk("d", "p.x>=708")
        wait("enemies[0].warn>0")
        assert read("p.hp===100 && !p.party && !p.armor && enemies.filter(live).length===1")
        wait("p.hp<100")
        x,y,hp = read("[p.x,p.y,p.hp]")
        print(nome, x,y,100,hp,read("caches.keys()"),flush=True)
        assert not errors, errors
        return 100-hp
    finally:
        ctx.close()


if __name__ == "__main__":
    with sync_playwright() as w:
        browser = w.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else "/tmp/chromium")
        controle = medir(browser, sys.argv[1], "Horta · +6 PV por poção", 2)
        vigia = medir(browser, sys.argv[1], "Vigia · −1 de dano recebido", 3)
        assert (controle, vigia) == (8,7), (controle,vigia)
        browser.close()
