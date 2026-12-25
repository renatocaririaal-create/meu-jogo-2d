"""Caminhada sem alterar coordenadas e retorno pelo atalho global."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2])
    page=browser.new_page(viewport=dict(width=393,height=740),has_touch=True)
    page.set_default_timeout(30000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(sys.argv[1])
    page.wait_for_function('last>0')
    def tap(name):
        page.get_by_role('button',name=name,exact=True).tap()
    def walk(x):
        page.keyboard.down('d')
        try: page.wait_for_function('p.x>='+str(x))
        finally: page.keyboard.up('d')
    tap('Mochila');tap('Vale de Aster');tap('Viajar para o vale')
    walk(507)
    tap('Cripta de Gelo')
    walk(262)
    page.keyboard.down(' ')
    try: page.wait_for_function('hasWin(0)')
    finally: page.keyboard.up(' ')
    tap('Mochila');tap('Voltar à praça')
    assert page.evaluate('p.x===320 && !p.vale.zone && p.vale.victories===1 && g===ctx')
    assert not errors,errors
    print('OK • Caminhada, combate e retorno pela mochila')
    browser.close()
