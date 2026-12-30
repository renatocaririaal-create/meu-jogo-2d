"""Retorno a Lúmen a partir de perfil antigo. Nenhuma posição injetada."""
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
    a.set_default_timeout(42000)
    errors=[]
    a.on('pageerror',lambda e:errors.append(str(e)))
    profile=json.dumps(dict(prologue=True,party=False,echo=True,q=4,vow='luna',lv=4,hp=106,dead=[4],gold=196,caveQuest=3,beacon=True,items={'Runa do eco':1}))
    a.add_init_script("if(!localStorage.elden63)localStorage.elden63="+json.dumps(profile))
    assert a.goto("http://127.0.0.1:%s/"%server.server_port).ok
    ev=a.evaluate
    def shot(name):
        a.screenshot(path='/tmp/retorno64-'+name+'.jpg',quality=89)
    def tap(label):a.get_by_role("button",name=label,exact=True).tap(timeout=6000)
    def state(stage,step):
        stats=ev('[p.x,p.y,p.signal64,max(),p.hp,p.gold,p.vow]')
        print(stage,stats)
        assert ev("localStorage.elden63")==profile and not errors,errors
        bonus=6 if step==3 else 0
        assert stats[2:]==[step,175+bonus,106+bonus,196,'luna']
        if step:assert ev('JSON.parse(localStorage.elden64).signal64')==step
    def walk(key,end):
        a.keyboard.down(key)
        try:a.wait_for_function(end)
        finally:a.keyboard.up(key)
    def reload(step):
        assert a.reload().from_service_worker
        a.wait_for_function('last>0 && p.coast')
        state('recarga offline',step)
    a.wait_for_function('last>0 && navigator.serviceWorker.controller')
    print(ev("caches.keys()"))
    server.shutdown()
    c.set_offline(True)
    state('praça',0)
    walk('a','p.x<64')
    tap('Costa de Lúmen')
    walk('a','p.x<205')
    tap('Observar o mar')
    tap('Centro')
    tap('Esquerda')
    state('duas luzes',2)
    ev("""()=>{window.original64=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){
        if(k==="elden64")throw new DOMException("full","QuotaExceededError");
        return original64.call(this,k,v)
      }}""")
    tap('Direita')
    expect(a.locator('#toast')).to_contain_text('Falha ao salvar')
    state('falha',2)
    shot('erro')
    reload(2)
    tap('Observar o mar')
    tap('Direita')
    state('bônus',3)
    expect(a.locator('#card')).to_contain_text('Se a Igreja')
    expect(a.locator('#lifeText')).to_have_text('112 / 181')
    expect(a.locator('#task')).not_to_contain_text('2/3')
    shot('luna')
    tap('Voltar')
    reload(3)
    tap('Observar o mar')
    assert not a.get_by_role('button',name='Direita',exact=True).count()
    expect(a.locator('#card')).to_contain_text('Se a Igreja')
    tap('Voltar')
    state('releitura',3)
    walk('d','p.x>=480')
    tap('Falar • Dina')
    expect(a.locator('#card')).to_contain_text('Desenhei a sequência')
    assert ev("document.querySelector('#card').scrollWidth <= document.querySelector('#card').clientWidth")
    shot('dina')
    tap('Voltar')
    walk('d','p.x>876')
    tap('Voltar a Elden')
    walk('d','p.x>=320')
    assert ev("!p.coast && quantity('Runa do eco')===1")
    state('volta',3)
    print('OK')
