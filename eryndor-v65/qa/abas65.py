"""Abas no mesmo perfil descartável. A gravação concorrente é simulada pela aba B."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium')
 for ver,url in zip(('64','65'),sys.argv[1:]):
    c=b.new_context(viewport={'width':393,'height':740},has_touch=True,is_mobile=True)
    a=c.new_page()
    a.add_init_script("if(!localStorage.elden63)localStorage.elden63=JSON.stringify({prologue:true,gold:3,lv:2})")
    a.goto(url)
    a.wait_for_function('last>0&&navigator.serviceWorker.controller')
    assert a.evaluate('save()')
    other=c.new_page()
    other.goto(url+'README.md')
    key='elden'+ver
    other.evaluate('key=>localStorage[key]=JSON.stringify({...JSON.parse(localStorage[key]),gold:91})',key)
    if ver=='65':
        a.wait_for_selector('#card.stale')
        a.keyboard.press('Escape')
        assert a.locator('#card.stale').is_visible()
    else:a.locator('#bag').tap()
    a.screenshot(path='/tmp/abas'+ver+'.jpg',quality=85)
    ok=a.evaluate('save()')
    balance=a.evaluate('k=>JSON.parse(localStorage[k]).gold',key)
    print(ver,ok,balance)
    assert (ok,balance)==((True,3) if ver=='64' else (False,91))
    if ver=='65':
        a.get_by_text('Recarregar partida',exact=True).tap()
        a.wait_for_function('p.gold===91')
        assert a.evaluate("JSON.parse(localStorage.elden63).gold===3")
    c.close()
