"""Teste isolado de falha de escrita, sem percurso de jogo."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else None)
    page = browser.new_page()
    page.add_init_script("""if (!localStorage.elden31) localStorage.elden31 = JSON.stringify({
        gold:-2, pots:-3, lv:4, items:{"Gel de slime":1}
    })""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    original = page.evaluate("localStorage.elden31")
    result = page.evaluate("""() => {
      const initial = [p.gold,p.pots,p.lv];
      room = rooms[2];
      const write = Storage.prototype.setItem;
      Storage.prototype.setItem = () => {throw Error("quota")};
      const failed = [sellOne("Gel de slime"),p.gold,quantity("Gel de slime"),saved];
      Storage.prototype.setItem = write;
      const retry = [sellOne("Gel de slime"),p.gold,quantity("Gel de slime"),saved];
      return {initial, failed, retry};
    }""")
    print(result)
    assert result == dict(initial=[0,0,4],failed=[False,0,1,False],retry=[True,5,0,True])
    page.reload()
    assert page.evaluate("localStorage.elden31") == original
    assert page.evaluate("[p.gold,p.pots,p.lv,quantity('Gel de slime')]") == [5,0,4,0]
    damaged = browser.new_page()
    damaged.add_init_script("localStorage.elden24 = '{'")
    damaged.goto(sys.argv[1])
    assert damaged.evaluate("!save() && localStorage.elden24 === '{'")
    assert "Falha ao carregar" in damaged.locator("#card").inner_text()
    browser.close()
