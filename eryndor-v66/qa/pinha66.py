"""Elden → Pinheiros → Elden, só comandos de jogo. Entrega offline."""
import sys,os
url,v=sys.argv[1:3]
key="elden64" if v=="65" else "elden65"
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',**(dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}))
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(50000)
 a.add_init_script("if(!localStorage."+key+")localStorage."+key+"=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,channel:3,pots:3,gold:56,party:true,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.'+key+'')
 a.wait_for_function('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:a.wait_for_function(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    a.wait_for_function(f'!crossing&&p.vale.zone==={z}')
 def shot(name):
    a.wait_for_timeout(40)
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.watch.resin,tusk?.phase]'))
    a.screenshot(path='/tmp/'+name+v+'.jpg',quality=86)
 wait=a.wait_for_function
 try:
    assert ev("p.lv===20&&p.party&&p.grove===3&&p.channel===3")
    cross("s",7)
    move("s","p.y>=585")
    cross("a",6)
    shot("entrada")
    move("a","p.x<=903")
    tap("Santuário");tap("Acender pedra")
    move("s","p.y>=611")
    move("a","p.x<=704")
    shot("trilha")
    tap("Pegadas partidas");tap("Libertar o javali")
    wait("tusk?.phase==='mira'&&tusk.crash")
    shot("investida")
    if v=="precisa":
        y=ev("p.y")
        move("w",f"p.y<={y-28.7}")
    else:move("w","p.y<=561")
    wait("tusk?.phase==='rachou'")
    shot("impacto")
    if v=="precisa":
        assert ev("tusk.precise66&&tusk.duration===4.4")
        ev("""()=>{const write=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){
          if(k==='elden66'&&JSON.parse(v).watch.resin===1&&!window.blocked){window.blocked=true;throw new DOMException("Quota","QuotaExceededError")}
          write.call(this,k,v)
        }}""")
    move("s","p.y>=609")
    if v=="precisa":
        a.keyboard.down("Space")
        try:wait("window.blocked")
        finally:a.keyboard.up("Space")
        assert ev("tusk.hp===1&&!p.watch.resin")
        shot("quota")
        wait("t>tusk.retry66")
    a.keyboard.down("Space")
    try:wait("p.watch.resin===1")
    finally:a.keyboard.up("Space")
    shot("livre")
    c.set_offline(True);a.reload()
    wait("last>0&&p.watch.resin===1")
    move("d","p.x>=898")
    move("w","p.y<=480")
    tap("Devolver casca");tap("Guardar pinha");tap("Voltar")
    assert ev("p.watch.marks===2&&resinWon()")
    a.reload()
    wait("last>0&&resinWon()")
    tap("Santuário")
    assert not a.get_by_text("Guardar pinha").count()
    cross("d",7)
    move("d","p.x>=549")
    cross("w",0)
    move("w","p.y<=467")

    move('w','p.y<=352')
    move('a','p.x<=165');move('w','p.y<=281')
    shot('rua')
    tap('Entrar • Forja')
    move('w','p.y<=321')
    tap('Forjar');shot('rui')
    if v!="65":
        tap("A têmpera da mata");shot("licao")
        tap("Durante a corrida");shot("dica");tap("Tentar de novo")
        tap("Depois do choque");shot("opcoes")
        tap("Avanço");wait("p.temper66===1")
        tap("Forjar");tap("A têmpera da mata");shot("aprendiz");tap("Voltar")
        assert ev("p.gold===56&&resinWon()")
    tap('Voltar')
    move('s','p.y>=392');tap('Sair')
    assert old==ev("localStorage."+key) and not errors
    if v!="65":
        assert a.reload().from_service_worker
        wait("last>0&&p.temper66===1&&!room")
        a.locator("#dash").tap()
        assert ev("dashDelay>0&&dashDelay<=2.201")
        assert ev("JSON.parse(localStorage.elden66).watch.resin===2")
    print("OK")
 except:
    shot("falha")
    print(ev("[$('use').textContent,!!crossing,tusk,document.body.innerText.slice(0,450)]"))
    raise
