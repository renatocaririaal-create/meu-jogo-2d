"""Elden → Bruma → Castelo → Elden, só comandos de jogo. Entrega offline."""
import sys,os
url,v=sys.argv[1:3]
key='elden67' if v=='68' else 'elden68'
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',**(dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}))
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(60000)
 a.add_init_script("if(!localStorage."+key+")localStorage."+key+"=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,watch:{resin:2},pots:3,gold:56,armor:2,blade:2,bruma:{wins:7,oath:1,lastDuel:-1,style:3,lights:3},ridge:{wins:20},bell61:3,cargo61:'fish',time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.'+key)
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
    a.wait_for_timeout(45)
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.watch.resin,p.ridge.matron]'))
    a.screenshot(path='/tmp/'+name+v+'.jpg',quality=87)
 wait=a.wait_for_function
 try:
    cross('s',7)
    move('s','p.y>=580')
    cross('d',4)
    move('d','p.x>=548')
    move('w','p.y<=292')
    shot('bruma')
    tap('Entrar no castelo')
    wait('p.vale.zone===10&&!crossing')
    move('w','p.y<=365')
    move('d','p.x>=745')
    shot('sala')
    tap('Arsenal')
    shot('rack')
    if v=="68":
        tap("Voltar");move("a","p.x<=350");shot("cora");sys.exit()
    tap("Treinar")
    wait("!!drill69")
    shot("faixa")
    wait("drill69.failed")
    shot("falhou")
    wait("drill69.phase==='warn'")
    move("s","p.y>=421")
    wait("drill69.phase==='open'")
    shot("aberto")
    move("w","p.y<=365")
    a.keyboard.down("Space");wait("drill69.score===1");a.keyboard.up("Space")
    wait("drill69.score===1")
    move("s","p.y>=420")
    shot("disco")
    wait("drill69.phase==='open'")
    move("w","p.y<=365")
    a.keyboard.down("Space");wait("p.drill69===1");a.keyboard.up("Space")
    wait("p.drill69===1")
    assert ev("JSON.parse(localStorage.elden69).drill69===1")
    shot("vitoria")
    tap('Voltar')
    move('a','p.x<=350');shot('cora')
    tap('Biblioteca');tap('Guarda da Coroa');shot('escolha')
    lesson=ev('lesson69(3)')
    hp=ev('max()')
    tap(lesson);tap('Voltar')
    assert ev('p.drill69===1')
    tap(lesson);tap('Confirmar '+lesson)
    assert ev('p.drill69===3&&max()')==hp+10
    shot('carta')
    tap('Voltar');tap('Voltar')
    move('d','p.x>=549')
    move('s','p.y>=505')
    tap('Sair do castelo')
    wait('p.vale.zone===4&&!crossing')
    move('s','p.y>=399')
    cross('a',7)
    move('a','p.x<=551')
    cross('w',0)
    c.set_offline(True)
    a.reload();wait("last>0")
    assert ev('p.vale.zone===0&&p.drill69===3&&max()')==hp+10
    assert ev('localStorage.'+key)==old and not errors
    shot('retorno')
    print('OK')
 except Exception:
    shot('erro')
    print(ev('[drill69,document.body.innerText]'))
    raise
 finally:
    print(errors)
