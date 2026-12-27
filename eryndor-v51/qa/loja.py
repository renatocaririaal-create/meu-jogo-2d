"""Testa a última unidade e a importação de estoques inválidos em perfis temporários."""
import sys,json
from urllib.parse import urlsplit
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
def verify(browser,url,w,h):
    u=urlsplit(url)
    legacy=json.dumps(dict(x=484,y=273,gold=20,items={"Gel de slime":1,"Cristal azul":2,"Presa de lobo":-3,"Runa do eco":1}))
    ctx=browser.new_context(has_touch=True,viewport={"width":w,"height":h},storage_state={"origins":[{"origin":u.scheme+"://"+u.netloc,"localStorage":[{"name":"elden3","value":legacy}]}],"cookies":[]})
    a=ctx.new_page()
    errors=[]
    a.on("pageerror",lambda e:errors.append(str(e)))
    assert a.goto(url,timeout=45000).ok
    if a.locator("#card.opening").is_visible(): a.get_by_text("Pular abertura",exact=True).click()
    a.wait_for_function("offline==='Offline pronto'",timeout=45000)
    a.set_default_timeout(6000)
    def visit():
        use=a.locator('#use')
        expect(use).to_contain_text('Entrar')
        use.tap()
        a.keyboard.down('w')
        expect(use).to_have_text('Comprar')
        a.keyboard.up('w')
        use.tap()
    visit()
    gel=a.get_by_role('button',name='Vender Gel de slime')
    crystal=a.get_by_role('button',name='Vender Cristal azul')
    tooth=a.get_by_role('button',name='Vender Presa de lobo')
    expect(tooth).to_be_disabled()
    a.screenshot(path=f'/tmp/market{w}.png')
    gel.evaluate("el=>{window.again=el.onclick}")
    gel.tap()
    expect(gel).to_be_disabled()
    a.evaluate("()=>{for(let i=0;i<20;i++)window.again()}")
    assert a.evaluate("p.gold===25 && !quantity('Gel de slime') && !sellOne('Gel de slime') && !sellOne('Runa do eco')")
    crystal.tap()
    assert a.evaluate("p.gold===41 && quantity('Cristal azul')===1")
    crystal.tap()
    expect(crystal).to_be_disabled()
    a.screenshot(path=f'/tmp/sold{w}.png')
    a.get_by_role('button',name='Voltar',exact=True).tap()
    a.locator('#bag').tap()
    for label in ["Equipamento", "Mundo", "Missões e objetivos", "Ajustes", "Recomeçar"]:
        a.get_by_role("button",name=label,exact=True).tap()
        if label in ["Mundo","Ajustes"]:continue
        a.get_by_role("button",name="Voltar",exact=True).tap()
        expect(a.locator("#card h2")).to_contain_text("Mochila")
    a.screenshot(path=f'/tmp/bag{w}.png')
    assert a.locator('.inventory .item-icon').count()>=4
    assert a.evaluate("p.gold===57 && Object.keys(p.items).length===1 && p.items['Runa do eco']===1")
    ctx.set_offline(True)
    assert a.reload().from_service_worker
    visit()
    expect(gel).to_be_disabled()
    expect(crystal).to_be_disabled()
    assert a.evaluate('p.gold')==57 and a.evaluate('localStorage.elden3')==legacy
    assert not errors,errors
    print(w,h,'OK, estoque zero, saldo 57, recarga offline e salvamento original intacto')
    ctx.close()
if __name__=="__main__":
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path='/tmp/chromium' if Path('/tmp/chromium').exists() else None)
        for size in [(852,393),(393,735)]:
            verify(b,sys.argv[1],*size)
        b.close()
