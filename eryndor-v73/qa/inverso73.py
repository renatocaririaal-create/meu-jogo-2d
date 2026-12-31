"""De Elden a Cedro, Sol e Câmara. Perfil v72 sintético, sem alterar a posição."""
import os,sys
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(Path(__file__).resolve().parents[1]), **kwargs)

with sync_playwright() as w:
    b = w.chromium.launch(executable_path='/tmp/chromium',**(dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if len(sys.argv)>1 and os.environ.get('HTTPS_PROXY') else {}))
    c = b.new_context(viewport=dict(width=360, height=740), has_touch=True, is_mobile=True)
    a = c.new_page()
    a.set_default_timeout(12000)
    errors = []
    a.on('pageerror', lambda e: errors.append(str(e)))
    ev, wait = a.evaluate, a.wait_for_function
    a.add_init_script("""if(performance.getEntriesByType("navigation")[0].type==="navigate"&&!localStorage.elden72&&!localStorage.elden73)
        localStorage.elden72=JSON.stringify({prologue:true,lv:20,xp:0,star62:2,hp:480,art:0,pots:5,
        blade:2,armor:2,time:9,bruma:{wins:7,oath:2,lastDuel:-1,style:3,lights:3},
        ridge:{wins:20},bell61:3,cargo61:'fish'})""")
    with ThreadingHTTPServer(('127.0.0.1',8893), Handler) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            assert a.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8893/').ok
            wait("last>0&&navigator.serviceWorker.controller")
            print(ev("caches.keys()"))
        finally:
            server.shutdown()
    c.set_offline(True)
    old = ev('localStorage.elden72')

    def tap(label):
        a.get_by_role('button', name=label, exact=True).tap()

    def move(k, cond):
        a.keyboard.down(k)
        try:
            wait(cond)
        finally:
            a.keyboard.up(k)

    def cross(k,z):
        move(k,'!!crossing')
        wait(f'!crossing&&p.vale.zone==={z}')

    def check(stage,day,xp=0,last=-1):
        expected=[stage,day,xp,last,2,7,2,3,'fish']
        for source in ['p','JSON.parse(localStorage.elden73)']:
            got=ev('()=>{const s='+source+';return [s.sinal73,s.vale.days,s.xp,s.bruma.lastDuel,s.bruma.oath,s.bruma.wins,s.star62,s.bell61,s.cargo61]}')
            assert got==expected,(source,got,expected)
        print('Memória e disco',got,flush=True)
        assert ev('localStorage.elden72')==old and not errors,errors

    def reload(*expected):
        assert a.reload().from_service_worker
        wait('last>0')
        assert ev('!navigator.onLine')
        check(*expected)

    def fail(action,stage,day):
        ev("""() => {
            const write = Storage.prototype.setItem;
            window.restoreWrite = () => { Storage.prototype.setItem = write; };
            Storage.prototype.setItem = function(k,v){
                if(k==='elden73') throw new DOMException('QA','QuotaExceededError');
                return write.call(this,k,v);
            }
        }""")
        try:
            tap(action)
            assert 'Falha ao salvar' in a.locator('#toast').inner_text()
            print('Reversão',action)
            check(stage,day)
        finally:
            ev('restoreWrite()')
        reload(stage,day)
        tap('Pousada')

    def twice(label):
        a.get_by_role('button',name=label,exact=True).evaluate('el=>{el.click();el.click()}')

    def card():
        return a.locator('#card').inner_text()

    try:
        assert ev('p.vale.zone===0&&p.bruma.oath===2&&p.star62===2&&p.sinal73===0')
        cross('s',7)
        move('s','p.y>=580')
        cross('d',4)
        print('Chegada',ev('[p.x,p.y,p.vale.days]'))
        move('d','p.x>=180')
        tap('Pousada')
        for _ in range(2):
            tap('Chaminé')
            assert 'árvores' in card()
            check(0,0)
            tap('Tentar de novo')
        fail('Pinheiros',0,0)
        twice('Pinheiros')
        assert 'Sol a leste' in card()
        check(1,0)
        fail('Amanhecer',1,0)
        twice('Amanhecer')
        reload(1,1)
        tap('Pousada')
        assert 'Sol a leste' in card() and 'Pinheiros' not in card()
        tap('Voltar')
        move('d','p.x>=912')
        tap('Pousada')
        assert 'Quatro piscadas' in card()
        fail('Transmitir sinal',1,1)
        twice('Transmitir sinal')
        assert 'Sinal recebido' in a.locator('#toast').inner_text()
        reload(2,1)
        tap('Pousada')
        assert 'Transmitir sinal' not in card() and '+20%' in card()
        tap('Voltar')
        move('a','p.x<=552')
        move('s','p.y>=672')
        tap('Câmara')
        wait('p.vale.zone===5&&!crossing')
        assert ev('valeFoes[0].echo&&duelReady()')
        move('d','valeFoes[0].x<=p.x+30')
        a.keyboard.down('Space')
        try:
            for _ in range(90):
                if ev('!valeFoes.length'): break
                a.keyboard.press('q')
                a.wait_for_timeout(400)
        finally:
            a.keyboard.up('Space')
        assert ev('!valeFoes.length')
        print(a.locator('#toast').inner_text())
        reload(2,1,276,1)
        assert ev('!valeFoes.length&&!duelReady()')
        print('OK')
    except Exception:
        print(ev('[p.vale.zone,p.x,p.y,p.hp,p.xp,p.lv,p.sinal73,$("use").textContent]'),card(),errors)
        raise
