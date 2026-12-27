"""Cenário pós-porto importado da V0.5. Caminhada da praça às duas feras e retorno."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=852,height=393),has_touch=True)
    page.set_default_timeout(33000)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.add_init_script("""if(!localStorage.elden05) localStorage.elden05=JSON.stringify({
      q:4,caveQuest:3,beacon:true,tide:3,dead:[4],lv:4,xp:20,gold:310,
      hp:160,blade:2,maxBlade:2,armor:2,maxArmor:2,party:true,
      items:{"Runa do eco":1,"Broche de Âmbar":1}})""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    initial=page.evaluate("localStorage.elden05")
    def step(key,condition):
        page.keyboard.down(key)
        try:page.wait_for_function(condition)
        finally:
            page.keyboard.up(key)
            print(key,page.evaluate("[p.x,p.y,p.hp,p.hunt,p.lv,p.xp]"),flush=True)
    def choice(name):
        page.get_by_role("button",name=name,exact=True).tap()
    page.locator("#task").tap()
    expect(page.locator("#card")).to_contain_text("4/6")
    choice("Bestiário")
    expect(page.locator("#card")).to_contain_text("Mariposa")
    choice("Voltar")
    choice("Voltar")
    page.keyboard.down("Space")
    step("d","p.x>=812")
    page.keyboard.up("Space")
    step("s","p.y>=455")
    page.screenshot(path="/tmp/javali.png")
    page.keyboard.down("Space")
    page.keyboard.press("q")
    page.wait_for_function("p.hunt===1")
    step("w","p.y<=349")
    step("d","p.x>=1090")
    step("w","p.y<=239")
    page.screenshot(path="/tmp/mariposa.png")
    page.keyboard.press("q")
    page.wait_for_function("p.hunt===3")
    page.keyboard.up("Space")
    page.context.set_offline(True)
    assert page.reload().from_service_worker
    step("s","p.y>=346")
    step("a","p.x<=322")
    step("w","p.y<=327")
    page.locator("#use").tap()
    # O save da V0.5 é anterior ao juramento obrigatório.
    choice("Confiar em Mira")
    choice("Continuar")
    page.locator("#use").tap()
    choice("Guardião • +35 de vida")
    assert page.reload().from_service_worker
    assert page.evaluate("p.vocation==='Guardião' && p.hp===max() && max()===115+p.lv*20 && p.hunt===3")
    assert page.evaluate("localStorage.elden05") == initial
    page.locator("#task").tap()
    expect(page.locator("#card")).to_contain_text("6/6")
    print("OK • caça, classe, recarga offline e V0.5 intacta")
    assert not errors,errors
    b.close()
