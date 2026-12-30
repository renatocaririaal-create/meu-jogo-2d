"""Elden, Mina, Mira e farol. Perfil sem coordenadas, teclado e toque."""
import sys,os
from playwright.sync_api import sync_playwright
url,ver=sys.argv[1:3]
with sync_playwright() as w:
 opts=dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}
 b=w.chromium.launch(executable_path='/tmp/chromium',**opts)
 c=b.new_context(viewport=dict(width=393,height=740),has_touch=True,is_mobile=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(34000)
 key='elden62' if ver=='63' else 'elden63'
 a.add_init_script('if(!localStorage.'+key+')localStorage.'+key+'=JSON.stringify({prologue:true,gold:37,q:4,caveQuest:1,dead:[4],vow:"mira",party:true,echo:true,knot63:1,lv:8,hp:240,armor:2,blade:2,pots:3})')
 assert a.goto(url,timeout=75000).ok
 ev=a.evaluate
 wait=a.wait_for_function
 old=ev('localStorage.'+key)
 wait('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap(timeout=6500)
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def shot(name):
    print(name,ev('[p.x,p.y,p.hp,p.caveQuest,p.gold,p.signal64,caveEnemies[3]?.hp]'))
    a.screenshot(path='/tmp/'+name+ver+'.jpg',quality=86)
 try:
    a.keyboard.down("Space");move('d','p.x>=1180');a.keyboard.up("Space")
    tap('Entrar na mina');wait('p.inCave')
    shot('entrada')
    a.keyboard.down("Space");move('d','p.x>=630');a.keyboard.up("Space")
    shot('cristais')
    move('d','p.x>=726')
    wait('caveEnemies[3].warn>0');shot('golpe')
    move('a','p.x<=634');wait('caveEnemies[3].warn<=0');shot('fora')
    move('d','p.x>=caveEnemies[3].x-37')
    a.keyboard.down('Space');wait('caveEnemies[3].awake');a.keyboard.up('Space')
    wait('caveEnemies[3].warn>0');shot('anel')
    wait('caveEnemies[3].warn<=0');shot('centro')
    if ver=='64':
        ev('''()=>{const write=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){
           if(k==="elden64"&&JSON.parse(v).caveQuest===2&&!window.denied64){
             window.denied64=true;throw new DOMException("Disco cheio","QuotaExceededError")
           }
           return write.call(this,k,v)
        }}''')
        a.keyboard.down('Space');wait('window.denied64');a.keyboard.up('Space')
        assert ev("p.caveQuest===1&&caveEnemies[3].hp===1&&!quantity('Núcleo de cristal')")
        shot("falha")
    a.keyboard.down('Space');wait('p.caveQuest===2');a.keyboard.up('Space')
    shot("vitoria")
    assert ev("quantity('Núcleo de cristal')===1")
    tap("Voltar a Elden");wait("!p.inCave")
    tap("Falar • Mira");shot("mira")
    tap("Receber 120 moedas e runa")
    assert ev("p.caveQuest===3&&quantity('Runa do eco')===1")
    move('a','p.x<64');tap("Costa de Lúmen")
    move('a','p.x<205');tap("Examinar farol");tap("Acender o farol")
    wait('p.beacon');shot("luz")
    if ver!='63':
        use=a.locator('#use')
        cap=ev('max()')
        use.tap();tap("Rever sinais");shot("pista");tap("Voltar")
        tap("Centro");tap("Direita");shot("engano")
        assert ev("p.signal64===1")
        tap("Voltar")
        c.set_offline(True)
        assert a.reload().from_service_worker
        wait('last>0&&p.signal64===1&&p.coast')
        use.tap();tap("Esquerda");tap("Direita");wait("document.getElementById('lifeText').textContent===Math.ceil(p.hp)+' / '+max()");shot("resposta")
        assert ev("p.signal64===3&&max()")==cap+6
        tap("Voltar")
        move("d","p.x>=482");tap("Falar • Dina");shot("cais");tap("Voltar")
        move("d","p.x>=880");tap("Voltar a Elden")
        move("d","p.x>=316");shot("retorno")
        assert ev("p.signal64===3&&!p.coast&&max()")==cap+6
    assert ev("localStorage."+key)==old and not errors
    print("OK")
 except Exception:
    shot("erro");print(a.locator("body").inner_text()[:450]);raise
