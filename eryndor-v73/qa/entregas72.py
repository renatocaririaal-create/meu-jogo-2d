"""Executar com python qa/entregas72.py após montar a página."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json

html = Path("index.html").read_text()
with sync_playwright() as w:
    browser = w.chromium.launch(executable_path="/tmp/chromium")
    for npc in ("Bram","Nilo"):
        bram = npc == "Bram"
        page = browser.new_page(service_workers="block",is_mobile=True,has_touch=True,
                                viewport=dict(width=393,height=710))
        errors = []
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.set_default_timeout(5000)
        page.route("http://localhost/**",lambda r:r.fulfill(body=html,content_type="text/html") if r.request.url.endswith("/") else r.abort())
        key = "elden71" if bram else "elden72"
        start = dict(x=2000 if bram else 660,y=343,prologue=True,lv=20,grove=3,hp=480,
                     gold=56,pots=3,time=9,vale=dict(zone=1,victories=64 if bram else 0,moss=0 if bram else 2))
        if not bram:start["carga72"]=1
        page.add_init_script(f"if(!sessionStorage.seeded){{sessionStorage.seeded=1;localStorage.{key}=JSON.stringify({json.dumps(start)})}}")
        page.goto("http://localhost/")
        ev=page.evaluate
        def reload():
            page.reload()
            page.wait_for_function("last>0")
        def button(name):return page.get_by_role("button",name=name,exact=True)
        def tap(name):button(name).tap()
        def choose():
            tap(npc)
            if not bram:tap("Manifesto da Lua")
        def verify(values,disk=True):
            for src in (["p","JSON.parse(localStorage.elden72)"] if disk else ["p"]):
                got=ev("()=>{const s="+src+";return [s.gold,s.pots,s.vale.moss,s.carga72,s.vale.victories,s.vale.fair]}")
                assert got==values+[112,2],(src,got,values)
        page.wait_for_function("last>0")
        original=ev("localStorage.elden71")
        before=[56,3,1,0] if bram else [56,3,2,1]
        after=[146,3,2,0] if bram else [56,5,2,2]
        verify(before,False)
        label="Receber 90 moedas" if bram else "Fornos comunitários"
        choose()
        if not bram:
            tap("Estábulo")
            verify(before)
            tap("Tentar de novo")
            tap("Botica")
            verify(before)
            tap("Tentar de novo")
        def fail_once(action,expected):
            ev("""()=>{const write=Storage.prototype.setItem;window.failed=0;
              Storage.prototype.setItem=function(k,v){
                if(k==='elden72'&&!window.failed){window.failed++;throw new DOMException('quota','QuotaExceededError')}
                write.call(this,k,v)}}""")
            tap(action)
            assert ev("window.failed===1&&$('toast').textContent.includes('Falha ao salvar')")
            verify(expected,not bram or ev("!!localStorage.elden72"))
        fail_once(label,before)
        reload()
        verify(before,False)
        choose()
        button(label).evaluate("el=>{el.click();el.click()}")
        verify(after)
        reload()
        verify(after)
        choose()
        assert not button(label).count()
        if bram:
            fail_once("Levar manifesto",after)
            reload()
            verify(after)
            choose()
            button("Levar manifesto").evaluate("el=>{el.click();el.click()}")
            after[3]=1
            reload()
            tap(npc)
            assert not button("Levar manifesto").count() and not button(label).count()
        else:
            assert "A marca da Lua" in ev("$('card').innerText")
        verify(after)
        assert ev("localStorage.elden71")==original and not errors, errors
        print(npc,before,after,"OK")
        page.close()
    browser.close()
