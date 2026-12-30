"""Sirva a pasta pai das duas versões. Usa perfil descartável do Chromium."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium')
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:errors.append(str(e)))
 def visit(n):
    assert a.goto(sys.argv[1]+str(n)+'/').ok
    a.wait_for_function("last>0&&navigator.serviceWorker.controller?.scriptURL.endsWith('"+str(n)+"/sw.js')")
 a.add_init_script("if(!localStorage.elden66)localStorage.elden66=JSON.stringify({prologue:true,lv:13,gold:78,hp:340})")
 visit(67)
 a.keyboard.down('s');a.wait_for_function('p.y>390');a.keyboard.up('s')
 a.wait_for_function('localStorage.elden67')
 # A 67 salva novamente ao sair. Observar a chave após pagehide.
 a.goto(sys.argv[1]+"67/sw.js")
 old=a.evaluate("localStorage.elden67")
 visit(68)
 a.wait_for_function('localStorage.elden68')
 assert a.evaluate('p.gold===78&&p.lv===13&&localStorage.elden67')==old
 names=a.evaluate('caches.keys()')
 print(names)
 assert all(any(name.startswith(f'eryndor-v{n}-') for name in names) for n in (67,68))
 c.set_offline(True)
 for n in (67,68):
    visit(n)
    assert a.evaluate('p.gold===78&&p.lv===13')
 assert not errors,errors
 print('OK')
 b.close()
