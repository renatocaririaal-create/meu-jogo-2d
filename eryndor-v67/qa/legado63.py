"""Regressão da ponte. Exige Chromium e Playwright, sem mudança de posição."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect
import json,os

class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw):
        super().__init__(*a,directory=str(Path(__file__).resolve().parents[1]),**kw)
    def log_message(self,*args): pass

with sync_playwright() as w, ThreadingHTTPServer(('127.0.0.1',0),Handler) as server:
    Thread(target=server.serve_forever,daemon=True).start()
    b=w.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'))
    c=b.new_context(viewport=dict(width=360,height=740),is_mobile=True,has_touch=True)
    a=c.new_page()
    a.set_default_timeout(15000)
    errors=[]
    a.on('pageerror',lambda e:errors.append(str(e)))
    profile=json.dumps(dict(prologue=True,party=True,echo=True,q=4,vow='mira',ribbon=0,lv=4,hp=160,dead=[4],gold=196))
    a.add_init_script("if(!localStorage.elden62)localStorage.elden62="+json.dumps(profile))
    assert a.goto("http://127.0.0.1:%s/"%server.server_port).ok
    ev=a.evaluate
    def shot(name):
        a.screenshot(path='/tmp/legado63-'+name+'.jpg',quality=89)
    def tap(label): a.get_by_role("button",name=label,exact=True).tap()
    def state(stage):
        values=ev('[p.x,p.y,p.ribbon,p.knot63,p.tactic,lunaShield63(),p.gold]')
        print(stage,values)
        assert ev("localStorage.elden62")==profile and not errors,errors
        return values[2:]
    def walk(key,end):
        a.keyboard.down(key)
        try:a.wait_for_function(end)
        finally:a.keyboard.up(key)
    a.wait_for_function("last>0 && navigator.serviceWorker.controller")
    print(ev("caches.keys()"))
    server.shutdown()
    c.set_offline(True)
    assert state('praça')==[0,0,0,14,196]
    walk('w','p.y<=346')
    walk('d','p.x>=619')
    tap('Chamar Luna')
    shot('prioridade')
    assert ev("p.ribbon===0 && !knotReady63()")
    tap('Procurar a mensagem')
    tap('Nós de Luna')
    assert state('fita')==[1,0,0,14,196]
    ev("""()=>{window.original63=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){
        if(k==="elden63")throw new DOMException("full","QuotaExceededError");
        return original63.call(this,k,v)
      }}""")
    tap("Barreira +4")
    expect(a.locator("#toast")).to_contain_text("Falha ao salvar")
    shot('erro')
    assert state('reversão')==[1,0,0,14,196]
    assert ev("JSON.parse(localStorage.elden63).ribbon===1&&!JSON.parse(localStorage.elden63).knot63")
    ev('()=>{Storage.prototype.setItem=original63}')
    tap('Nós de Luna')
    tap('Barreira +4')
    shot('barreira')
    tap('Continuar')
    assert ev("!knotReady63() && JSON.parse(localStorage.elden63).tactic===2")
    for i in range(2):
        assert a.reload().from_service_worker
        a.wait_for_function("last>0 && !knotReady63()")
        assert state('offline')==[1,2,2,18,196]
        a.locator('#bag').tap()
        tap('Grupo')
        tap('Táticas de Luna')
        expect(a.locator('#card')).to_contain_text('absorve até 18')
        shot('tatica')
        assert ev("document.querySelector('#card').scrollWidth<=document.querySelector('#card').clientWidth")
        if i==0:
            tap("Cura")
            assert state("troca")==[1,2,0,18,196]
            a.locator("#bag").tap()
            tap("Grupo")
            tap("Táticas de Luna")
            tap("Barreira")
            continue
        tap('Voltar')
        tap('Voltar')
    walk('a','p.x<=321')
    assert state('volta')==[1,2,2,18,196]
    print("OK")
