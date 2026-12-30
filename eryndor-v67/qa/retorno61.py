"""Perfil da v60, ponte já vencida. Execute da raiz da v61. O servidor local para antes das recargas."""
import sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:8869/"
server = None
if len(sys.argv)==1:
    server = ThreadingHTTPServer(("127.0.0.1",8869), SimpleHTTPRequestHandler)
    Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else "/tmp/chromium")
    ctx = browser.new_context(viewport=dict(width=393,height=740),has_touch=True,is_mobile=True)
    page = ctx.new_page()
    page.set_default_timeout(20000)
    session = ctx.new_cdp_session(page)
    errors = []
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.add_init_script("""if(!localStorage.elden60 && !localStorage.elden61)
      localStorage.elden60=JSON.stringify({prologue:true,lv:20,hp:480,art:0,pots:5,blade:2,armor:2,
        time:9,ridge:{wins:20,ore:1,fish:1},post59:3})""")
    assert page.goto(url).ok
    wait, ev = page.wait_for_function, page.evaluate
    wait('last>0&&navigator.serviceWorker.controller')
    legacy = ev('localStorage.elden60')
    print(ev('caches.keys()'))

    def tap(label):
        page.get_by_role("button",name=label,exact=True).tap(timeout=4000)

    def walk(direction,until):
        x,y = dict(S=(0,1),N=(0,-1),L=(1,0),O=(-1,0))[direction]
        r = page.locator("#stick").bounding_box()
        point = dict(x=r["x"]+r["width"]/2+30*x,y=r["y"]+r["height"]/2+30*y)
        session.send("Input.dispatchTouchEvent",dict(type="touchStart",touchPoints=[point]))
        try:
            wait(until)
        finally:
            session.send("Input.dispatchTouchEvent",dict(type="touchEnd",touchPoints=[]))

    def cross(direction,zone):
        walk(direction,"!!crossing")
        wait(f"!crossing&&p.vale.zone==={zone}")
        print("Zona",zone)

    def reload():
        assert page.reload().from_service_worker
        wait("last>0")

    def village():
        tap("Aldeia da Névoa")
        tap("O sino da ponte")

    def check(stage,cargo="",fish=1,pots=5):
        state = ev("""[p,JSON.parse(localStorage.elden61)].map(s=>[s.bell61,s.cargo61,
          s.ridge.fish,s.pots,s.ridge.ore,s.ridge.wins,s.post59,s.lv])""")
        print("Memória e disco",state)
        assert state==[[stage,cargo,fish,pots,1,20,3,20]]*2
        assert ev("localStorage.elden60")==legacy
        assert not errors,errors

    brew = "Preparar poção • 2 peixes"
    try:
        assert ev("p.vale.zone===0&&p.bell61===1")
        cross("S",7)
        cross("S",8)
        check(1)
        assert ev("!valeFoes.some(e=>e.id===2||e.id===4)")
        walk("S","p.y>=508")
        walk("L","p.x>=990")
        walk("N","p.y<=426")
        wait('$("task").textContent.includes("Toque o sino")')
        tap("Sino da ponte")
        tap("Tocar sino")
        check(2)
        if server:
            server.shutdown()
            server.server_close()
            print("Servidor local encerrado")
        ctx.set_offline(True)
        reload()
        check(2)
        wait('$("task").textContent.includes("Ponte ↓ · Aldeia")')
        print(ev('$("task").innerText'))
        tap("Sino da ponte")
        assert "Tocar sino" not in page.locator("#card").inner_text()
        tap("Voltar")
        walk("S","p.y>=508")
        wait('$("task").textContent.includes("Ponte ← · Aldeia")')
        print(ev('$("task").innerText'))
        walk("O","p.x<=540")
        walk("N","p.y<=318")
        wait('$("task").textContent.includes("Escolha a carga")')
        village()
        ev("""() => {
            const original = Storage.prototype.setItem;
            window.failures = 0;
            Storage.prototype.setItem = function(k,v){
                if(k==="elden61" && JSON.parse(v).bell61===3){
                    window.failures++;
                    throw new DOMException("Teste","QuotaExceededError");
                }
                return original.call(this,k,v);
            };
        }""")
        tap("Receber peixe")
        assert ev("window.failures===1")
        assert "Falha ao salvar" in page.locator("#toast").text_content()
        check(2)
        reload()
        check(2)
        village()
        assert "Receber minério" in page.locator("#card").inner_text()
        stale = page.get_by_role("button",name="Receber peixe").element_handle()
        tap("Receber peixe")
        stale.evaluate("el=>el.click()")
        check(3,"fish",3)
        reload()
        check(3,"fish",3)
        village()
        receipt = page.locator("#card").inner_text()
        assert "Receber" not in receipt and "dois peixes" in receipt
        tap("Voltar")
        walk("S","p.y>=416")
        walk("L","p.x>=631")
        tap("Bancada")
        tap(brew)
        check(3,"fish",1,6)
        reload()
        check(3,"fish",1,6)
        tap("Bancada")
        assert brew not in page.locator("#card").inner_text()
        tap("Voltar")
        walk("O","p.x<=541")
        cross("N",7)
        tap("Marco da Serra")
        assert "Travessia concluída" in page.locator("#card").inner_text()
        tap("Voltar")
        cross("N",0)
        check(3,"fish",1,6)
        print("OK")
    except Exception:
        print(ev('[p.vale.zone,p.x,p.y,p.hp,p.ridge,p.bell61,$("use").textContent,$("card").innerText]'),errors)
        raise
    finally:
        browser.close()
