"""Percurso real com combate, sem perfil preparado. python qa/bosque71.py URL 71"""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


def run(context, url):
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    response = page.goto(url, timeout=45000)
    assert response and response.ok, response
    page.set_default_timeout(18000)
    use = page.locator("#use")
    card = page.locator("#card")
    task = page.locator("#task")
    keys = page.keyboard

    def choice(label):
        card.get_by_role("button", name=label, exact=True).tap()

    def walk(key, until):
        # Observa coordenadas para soltar a tecla. A física e as colisões rodam normalmente.
        keys.down(key)
        try:
            page.wait_for_function(until)
        finally:
            keys.up(key)

    def shot(name):
        print(name,page.evaluate("[p.x,p.y,p.q,p.hp,p.k,p.gold]"),flush=True)
        page.screenshot(path="/tmp/"+name+ver+".jpg",quality=87)
    try:
        choice("Pular abertura")
        expect(task).to_contain_text("Mira")
        walk("w", "p.y <= 329")
        expect(use).to_contain_text("Mira")
        use.tap()
        choice("Aceitar missão")
        expect(task).to_contain_text("0/3")
        walk("s", "p.y >= 346")
        walk("d", "p.x >= 401")
        expect(use).to_contain_text("Luna")
        use.tap()
        choice("Formar grupo")
        print("Missão iniciada e Luna recrutada", flush=True)

        walk("d", "p.x >= 620")
        shot("rio")
        expect(use).to_contain_text("Ouvir o eco")
        use.tap()
        choice("Guardar a fita")
        assert page.evaluate("p.echo")
        walk("d", "p.x >= 708")
        shot("mata")
        page.wait_for_function("enemies[0].warn>0",timeout=4800)
        shot("salto")
        page.locator("#spell").tap()
        shot("pulso")
        print("Ponte atravessada e primeiro slime derrotado", flush=True)
        keys.down("Space")
        try:
            # Acompanhe os alvos móveis pelos controles, inclusive em recuos.
            for i in [0,1,2,3,4]:
                for _ in range(120):
                    done, dx, dy, ready = page.evaluate("""i=>[
                      p.dead.includes(i), enemies[i].x-p.x, enemies[i].y-p.y,magic<=0
                    ]""",i)
                    if i in (2,3) and _==0:shot("luta"+str(i))
                    if done:break
                    if ready and dx*dx+dy*dy<80**2:keys.press("q")
                    step=[]
                    if abs(dx)>16:step.append("d" if dx>0 else "a")
                    if abs(dy)>16:step.append("s" if dy>0 else "w")
                    for k in step:keys.down(k)
                    page.wait_for_timeout(95)
                    for k in step:keys.up(k)
                assert done,i
                if i==2:expect(task).to_contain_text("guardião")
            expect(task).to_contain_text("Volte")
            walk("w" if page.evaluate("p.y>346") else "s",
                 "p.y<=346" if page.evaluate("p.y>346") else "p.y>=346")
        finally:
            keys.up("Space")
        print("Guardião derrotado, início do retorno a pé", flush=True)
        shot("chefe")
        walk("d","p.x>=1146")
        walk("w","p.y<=289")
        shot("tronco")
        assert page.evaluate("""()=>{let n=0; for(let dx=-25;dx<=25;dx++)for(let dy=-25;dy<=25;dy++)
          if(dx*dx+dy*dy<676&&free(1154+dx,285+dy))n++;return n}""")==2109
        if ver!="70":
            expect(use).to_contain_text("Tronco oco")
            use.tap();shot("casca");choice("Guardar semente")
            if card.is_visible():choice("Continuar")
            assert page.evaluate("p.semente71===1")
        walk("s","p.y>=345")
        walk("a", "p.x <= 630")
        shot("volta")
        if ver!="62":
            expect(use).to_contain_text("Nós de Luna")
            use.tap();shot("escolha");choice("Cura +4");shot("no");choice("Continuar")
            assert page.evaluate("p.knot63===1&&lunaHeal63()===18")
            page.wait_for_function("navigator.serviceWorker.controller")
            context.set_offline(True)
            assert page.reload().from_service_worker
            page.wait_for_function("last>0&&p.knot63===1&&!knotReady63()")
        if ver!="70":
            walk("a","p.x<=482")
            walk("w","p.y<=321")
            expect(use).to_contain_text("Ada")
            use.tap();shot("ada")
            choice("Mostrar semente");shot("destino")
            choice("Horta · +6 PV por poção");choice("Voltar")
            choice("Horta · +6 PV por poção");choice("Confirmar Horta")
            shot("horta");choice("Continuar")
            assert page.evaluate("p.semente71===2&&potionPower()>=56")
            assert page.reload().from_service_worker
            page.wait_for_function("last>0&&p.semente71===2")
            use.tap()
            expect(card).not_to_contain_text("Mostrar semente")
            choice("Investigar a janela")
            assert page.evaluate("p.windowCase===1")
            walk("s","p.y>=346")
        walk("a", "p.x <= 324")
        walk("w", "p.y <= 328")
        expect(use).to_contain_text("Mira")
        keys.press("e")
        choice("Receber 100 moedas")
        choice("Confiar em Luna")
        choice("Continuar")
        assert page.evaluate("p.vow==='luna'")

        shot("mira")
        if ver!="62":
            walk("s","p.y>=345");walk("d","p.x>=620")
            expect(use).to_contain_text("Chamar Luna");use.tap();shot("fita")
            assert page.evaluate("p.knot63===1&&p.ribbon===0")
        assert not errors,errors
    except Exception:
        shot("falha")
        print(errors)
        raise
import sys,os
ver=sys.argv[2]
with sync_playwright() as w:
    opts=dict(proxy=dict(server=os.environ["HTTPS_PROXY"]),args=["--ignore-certificate-errors"]) if sys.argv[1].startswith("https") else {}
    b=w.chromium.launch(executable_path="/tmp/chromium",**opts)
    run(b.new_context(viewport=dict(width=393,height=740),has_touch=True,is_mobile=True),sys.argv[1])
    print("OK")
