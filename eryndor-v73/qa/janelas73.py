"""De Elden à carta de Sol e de volta. Perfil v72 sintético, sem alterar a posição."""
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
    a.set_default_timeout(30000)
    errors = []
    a.on('pageerror', lambda e: errors.append(str(e)))
    ev, wait = a.evaluate, a.wait_for_function
    a.add_init_script("""if(performance.getEntriesByType("navigation")[0].type==="navigate"&&!localStorage.elden72&&!localStorage.elden73)
        localStorage.elden72=JSON.stringify({prologue:true,lv:20,hp:480,art:0,pots:5,
        blade:2,armor:2,time:9,bruma:{wins:7,oath:1,lastDuel:-1,style:3,lights:3},
        ridge:{wins:20},bell61:3,cargo61:'fish'})""")
    with ThreadingHTTPServer(('127.0.0.1',8883), Handler) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            assert a.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8883/').ok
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

    def check(stage):
        print(stage, ev('[p.vale.zone,p.x,p.y,p.hp,p.bruma.lastDuel,p.star62,spellDamage(),$("use").textContent]'),flush=True)
        a.screenshot(path='/tmp/janelas73-'+stage+'.jpg', quality=85)

    def resume(stage):
        assert a.reload().from_service_worker
        wait('last>0')
        assert ev(f'p.star62==={stage}&&p.bruma.oath===1&&p.bruma.wins===7&&p.bruma.lastDuel===p.vale.days')
        assert ev("p.bell61===3&&p.cargo61==='fish'&&!navigator.onLine")

    def open_book():
        tap('Biblioteca')
        tap('O céu partido')
        return a.locator('#card').inner_text()

    def retry(action,stage):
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
            assert ev(f'p.star62==={stage}&&JSON.parse(localStorage.elden73).star62==={stage}')
            assert ev('spellDamage()') == base
            check('falha'+str(stage))
        finally:
            ev('restoreWrite()')

    try:
        assert ev('p.vale.zone===0&&p.bruma.oath===1&&p.bruma.lastDuel===-1&&p.star62===0')
        cross('s',7)
        move('s','p.y>=580')
        cross('d',4)
        check('cedro')
        move('d','p.x>=548')
        move('s','p.y>=672')
        tap('Câmara')
        wait('p.vale.zone===5&&!crossing')
        assert ev("valeFoes[0].name==='Eco de Vésper'&&valeFoes[0].echo&&!nearStar62()")
        check('eco')
        move('d','p.x>=410')
        for pattern, key, target in [('e.line','w','p.y<=294'),('!e.line&&!e.repeat62','s','p.y>=371'),('e.repeat62','w','p.y<=300')]:
            wait('()=>{const e=valeFoes[0];return e.wind>0&&'+pattern+'}')
            hp,phase,wind = ev("[p.hp,valeFoes[0].phase,valeFoes[0].wind]")
            # Comece a esquiva antes de aguardar a captura do quadro.
            a.keyboard.down(key)
            try:
                check("aviso"+str(phase))
                wait(target)
            finally:
                a.keyboard.up(key)
            print("margem",wind,ev("[valeFoes[0].wind,p.y]"))
            wait('valeFoes[0].wind<=0')
            assert ev('valeFoes[0].openUntil>t') and ev('p.hp') >= hp
        check('brecha')
        move('s','p.y>=343')
        if ev('valeFoes[0].x>p.x+30'):
            move('d','valeFoes[0].x<=p.x+30')
        a.keyboard.down('Space')
        try:
            for i in range(90):
                if ev('!valeFoes.length'): break
                a.keyboard.press('q')
                a.wait_for_timeout(400)
        finally:
            a.keyboard.up('Space')
        assert ev('!valeFoes.length&&p.bruma.lastDuel===p.vale.days&&p.bruma.wins===7')
        move('d','p.x>=685')
        check('vitoria')
        base = ev('spellDamage()')
        tap('Astrolábio')
        retry('Retirar lente',0)
        tap('Astrolábio')
        tap('Retirar lente')
        resume(1)
        assert ev('!valeFoes.length&&spellDamage()') == base
        tap('Astrolábio')
        assert 'Retirar lente' not in a.locator('#card').inner_text()
        tap('Voltar')
        move('a','p.x<=117')
        tap('Sair')
        wait('p.vale.zone===4&&!crossing')
        move('w','p.y<=292')
        tap('Entrar no castelo')
        wait('p.vale.zone===10&&!crossing')
        move('w','p.y<=354')
        move('a','p.x<=353')
        assert 'mapa do céu para Sol' in open_book()
        retry('Montar a lente',1)
        open_book()
        tap('Montar a lente')
        assert ev('spellDamage()') == base+3
        resume(2)
        for i in range(2):
            letter = open_book()
            assert 'Mapa do céu em Sol • Farol em Cedro' in letter and 'Montar a lente' not in letter
            check('carta')
            tap('Voltar')
            assert ev('spellDamage()') == base+3
        move('d','p.x>=549')
        move('s','p.y>=505')
        tap('Sair do castelo')
        wait('p.vale.zone===4&&!crossing')
        move('s','p.y>=399')
        move('d','p.x>=911')
        check('sol')
        tap('Pousada')
        check('pergunta')
        tap('Pinheiros')
        assert ev('p.sinal73===0')
        tap('Tentar de novo')
        tap('Chaminé')
        check('rota')
        tap('Voltar')
        resume(2)
        assert ev('p.sinal73===1')
        move('a','p.x<=187')
        check('oeste')
        tap('Pousada')
        check('sinal')
        tap('Transmitir sinal')
        assert ev('p.sinal73===2')
        resume(2)
        tap('Pousada')
        check('memoria')
        assert 'Transmitir sinal' not in a.locator('#card').inner_text()
        tap('Voltar')
        cross('a',7)
        move('a','p.x<=551')
        cross('w',0)
        resume(2)
        check('elden')
        assert ev('p.vale.zone===0&&spellDamage()') == base+3
        assert ev('localStorage.elden72') == old and not errors,errors
        print('OK')
    except Exception:
        check('erro')
        print(ev('valeFoes'),errors)
        raise
