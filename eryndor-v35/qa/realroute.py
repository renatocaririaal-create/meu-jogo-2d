"""Percurso de Elden por teclado e toque. Uso: python qa/realroute.py URL"""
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
        expect(use).to_contain_text("Ouvir o eco")
        use.tap()
        choice("Guardar a fita")
        assert page.evaluate("p.echo")
        walk("d", "p.x >= 708")
        page.locator("#spell").tap()
        expect(task).to_contain_text("1/3")
        print("Ponte atravessada e primeiro slime derrotado", flush=True)
        keys.down("Space")
        try:
            # Acompanhe os alvos móveis pelos controles, inclusive em recuos.
            for i in [1,2,3,4]:
                for _ in range(120):
                    done, dx, dy, ready = page.evaluate("""i=>[
                      p.dead.includes(i), enemies[i].x-p.x, enemies[i].y-p.y,magic<=0
                    ]""",i)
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
        walk("a", "p.x <= 324")
        walk("w", "p.y <= 328")
        expect(use).to_contain_text("Mira")
        keys.press("e")
        choice("Receber 100 moedas")
        choice("Confiar em Luna")
        choice("Continuar")
        assert page.evaluate("p.vow==='luna'")
        page.locator("#bag").tap()
        expect(card).to_contain_text("Rank E")
        expect(card).to_contain_text("Você, Luna")
        expect(card).to_contain_text("Badalo de cristal")
        expect(card).to_contain_text("196 moedas")
        expect(card).to_contain_text("Offline pronto", timeout=30000)
        context.set_offline(True)
        response = page.reload()
        assert response and response.ok and response.from_service_worker
        page.locator("#bag").tap()
        expect(card).to_contain_text("196 moedas")
        expect(card).to_contain_text("Rank E")
        choice("Voltar")
        expect(use).to_contain_text("Mira")
        use.tap()
        choice("Aceitar • Ecos de cristal")
        walk("s", "p.y >= 347")
        keys.down("Space")
        try:
            walk("d", "p.x >= 1180")
        finally:
            keys.up("Space")
        expect(use).to_contain_text("Entrar na mina")
        use.tap()
        page.wait_for_function("p.inCave")
        print("Portal alcançado a pé, mina offline", flush=True)
        walk("a", "p.x <= 104")
        expect(use).to_contain_text("Sair da mina")
        use.tap()
        page.wait_for_function("!p.inCave")
        walk("d", "p.x >= 1180")
        expect(use).to_contain_text("Entrar na mina")
        use.tap()
        page.wait_for_function("p.inCave")
        starting = page.evaluate("p.gold")
        keys.down("Space")
        try:
            for i, x in enumerate([225, 383, 520, 757]):
                walk("d", f"p.x >= {x}")
                if i == 3:
                    page.wait_for_function("caveEnemies[3].awake === true")
                    print("Segunda fase do golem confirmada", flush=True)
                keys.press("q")
                page.wait_for_function(f"caveEnemies[{i}].hp <= 0", timeout=15000)
        finally:
            keys.up("Space")
        choice("Voltar a Elden")
        expect(use).to_contain_text("Mira")
        use.tap()
        choice("Receber 120 moedas e runa")
        response = page.reload()
        assert response and response.from_service_worker
        final = page.evaluate("[p.gold,p.caveQuest,quantity('Runa do eco'),quantity('Núcleo de cristal'),p.inCave]")
        assert final == [starting + 3*14 + 85 + 120, 3, 1, 1, False], final
        print("Mina, retorno pelo diálogo do jogo e recarga offline", starting, final)
        assert page.evaluate("p.visits.mira >= 3 && p.visits.luna === 1 && new Set(people.map(a=>a.id)).size === people.length")
        assert not errors, errors
        print("OK — recompensa, rank E e recarga offline")
    except Exception:
        print("Console:", errors)
        print("Objetivo:", task.inner_text())
        print("Estado observado:", page.evaluate("({x:p.x,y:p.y, hp:p.hp, q:p.q, dead:p.dead})"))
        raise


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("url")
    cli.add_argument("--chromium", default="/tmp/chromium" if Path("/tmp/chromium").is_file() else None)
    args = cli.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        try:
            with browser.new_context(viewport={"width": 852, "height": 393}, has_touch=True) as ctx:
                run(ctx, args.url)
        finally:
            browser.close()
