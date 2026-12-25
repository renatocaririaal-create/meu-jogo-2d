"""Teste em perfil descartável. Exemplo: python qa/smoke.py http://localhost:8000/"""
import argparse
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def check(context, url):
    page = context.new_page()
    page.set_default_timeout(10000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    response = page.goto(url, timeout=45000)
    assert response and response.ok, response
    page.wait_for_function("navigator.serviceWorker?.controller != null", timeout=45000)
    card = page.locator("#card")
    use = page.locator("#use")

    def press(label):
        card.get_by_role("button", name=label, exact=True).tap()

    def visit(name, verb):
        # Atalho só entre casas. Entrada, caminhada até o balcão e ações usam a interface.
        page.evaluate("""name => {
            if (room) leave();
            const home = rooms.find(r => r.name === name);
            p.x = home.x;
            p.y = home.y;
        }""", name)
        expect(use).to_contain_text(name)
        use.tap()
        expect(use).to_have_text("Sair")
        page.keyboard.down("w")
        try:
            expect(use).to_have_text(verb)
        finally:
            page.keyboard.up("w")
        use.tap()
        expect(card).to_be_visible()

    def inventory(weapon, coins, potions):
        page.locator("#bag").tap()
        expect(card).to_contain_text(f"Mochila · {coins} moedas")
        expect(card).to_contain_text(weapon)
        expect(card).to_contain_text(f"Poção × {potions}")

    inventory("Espada de viajante", 0, 1)
    expect(card).to_contain_text("Offline pronto", timeout=30000)
    press("Voltar")
    visit("Guilda", "Balcão")
    press("Ranking")
    expect(card).to_contain_text("Você")
    press("Missões")
    press("Levar encomenda")
    visit("Botica", "Poções")
    press("Entregar ervas")
    visit("Guilda", "Balcão")
    press("Receber 35 moedas")
    inventory("Espada de viajante", 35, 2)
    press("Voltar")
    visit("Forja", "Forjar")
    press("Sabre de Elden • 25")
    visit("Loja", "Comprar")
    press("Poção • 10")
    inventory("Sabre de Elden", 0, 3)
    press("Equipamento")
    press("Espada de viajante")
    inventory("Espada de viajante", 0, 3)
    press("Equipamento")
    press("Sabre de Elden")
    visit("Guilda", "Balcão")
    expect(card).to_contain_text("Correio de Elden · Concluído")
    press("Aceitar patrulha")

    context.set_offline(True)
    response = page.reload()
    assert response and response.ok and response.from_service_worker, response
    inventory("Sabre de Elden", 0, 3)
    press("Mapa e missões")
    expect(card).to_contain_text("Patrulha · 0/3")
    expect(card).to_contain_text("Entrega · Concluída")
    assert not errors, errors
    print("OK — guilda, correio, forja, loja, equipamento e recarga offline")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url")
    parser.add_argument("--chromium", help="Caminho para um Chromium específico")
    args = parser.parse_args()
    with sync_playwright() as pw:
        binary = args.chromium
        if not binary and Path("/tmp/chromium").is_file():
            binary = "/tmp/chromium"
        browser = pw.chromium.launch(executable_path=binary)
        try:
            with browser.new_context(viewport={"width": 852, "height": 393}, has_touch=True) as context:
                check(context, args.url)
        finally:
            browser.close()
