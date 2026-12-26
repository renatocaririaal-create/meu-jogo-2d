"""Viagem da praça ao porto e de volta por toque e teclado. Perfil descartável."""
import sys
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=852,height=393),has_touch=True)
    page.set_default_timeout(16000)
    errors=[]
    page.on("pageerror",lambda e: (errors.append(str(e)),print(e,flush=True)))
    page.add_init_script("""if(!localStorage.elden04) localStorage.elden04=JSON.stringify({gold:17,pots:3})""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    old=page.evaluate("localStorage.elden04")
    def tap(name):
        page.get_by_role("button",name=name,exact=True).tap()
    def walk(key,cond):
        page.keyboard.down(key)
        try:page.wait_for_function(cond)
        finally:page.keyboard.up(key)
    use=page.locator("#use")
    page.wait_for_function("last>0")
    walk("s","!!crossing")
    page.wait_for_function("!crossing")
    walk("s","p.y>=305")
    walk("a","!!crossing")
    page.wait_for_function("!crossing&&p.harbor")
    expect(use).to_contain_text("Inês")
    page.screenshot(path="/tmp/porto.png")
    use.tap()
    tap("Aceitar • Maré de Âmbar")
    for i,x in enumerate([248,470,680]):
        walk("d",f"p.x>={x}")
        expect(use).to_have_text("Acender lanterna")
        use.tap()
        page.wait_for_function(f"litCount()==={i+1}")
    print("Lanternas OK",flush=True)
    page.wait_for_function("navigator.serviceWorker.controller!==null")
    page.context.set_offline(True)
    assert page.reload().from_service_worker
    walk("d","p.x>=889 || dist(p,crab)<51")
    page.wait_for_function("crab.warn>0")
    page.screenshot(path="/tmp/casco.png")
    page.keyboard.press("q")
    page.keyboard.down("Space")
    try: page.wait_for_function("p.tide===2")
    finally: page.keyboard.up("Space")
    walk("a","p.x<=158")
    expect(use).to_contain_text("Inês")
    use.tap()
    page.evaluate("""() => { const btn=$('card').querySelector('button'); btn.click(); btn.click() }""")
    assert page.reload().from_service_worker
    assert page.evaluate("p.gold===92 && p.tide===3 && quantity('Broche de Âmbar')===1 && !quantity('Pérola da maré')")
    page.keyboard.press("q")
    assert page.evaluate("magic>0 && magic<=2")
    use.tap()
    assert "Receber 75" not in page.locator("#card").inner_text()
    tap("Voltar")
    walk("a","!!crossing")
    page.wait_for_function("!crossing&&p.vale.zone===7")
    page.wait_for_function("!p.harbor && !portCanvas")
    assert page.evaluate("localStorage.elden04") == old
    assert not errors, errors
    print("OK • missão, magia, prêmio único, 17 → 92, retorno, save V0.4 intacto")
    b.close()
