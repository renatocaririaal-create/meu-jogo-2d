"""Elden → Gruta → Elden, só comandos de jogo. Entrega offline."""
import sys,os
url,v=sys.argv[1:3]
key='elden66' if v=='67' else 'elden67'
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',**(dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}))
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(60000)
 a.add_init_script("if(!localStorage."+key+")localStorage."+key+"=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,watch:{resin:2},pots:3,gold:56,party:true,time:9})")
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
    assert ev("p.watch.resin===2&&p.lv===20")
    power=ev("potionPower()")
    cross("s",7);cross("s",8)
    move("s","p.y>=690")
    move("a","p.x<=450");shot("entrada")
    wait("valeFoes.find(e=>e.id===3)?.wind>0");shot("comum")
    a.keyboard.down("Space")
    move("a","p.x<=368")
    wait("p.ridge.wins&8");a.keyboard.up("Space")
    move("a","p.x<=202")
    shot("fenda")
    tap("Fenda na rocha")
    wait("!crossing&&p.vale.zone===9")
    move("d","p.x>=498")
    wait("valeFoes[0]?.wind>0")
    shot("teia")
    move("s","p.y>=399")
    wait("valeFoes[0]?.stun>0")
    shot("esquiva")
    if v!="67" and ev("p.vale.zone===9"):
        wait("valeFoes[0]?.wind>0&&valeFoes[0].pattern68==='ring'");shot("anel")
        move("s","p.y>=488");wait("valeFoes[0]?.stun>0");shot("fora")
    if v=="quota":
        ev("""()=>{const write=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){
          if(k==="elden68"&&JSON.parse(v).ridge.matron&&!window.full){
            window.full=true;throw new DOMException("Quota","QuotaExceededError")
          }
          write.call(this,k,v)}}""")
    a.keyboard.down("Space")
    try:
        move("w","p.y<=346")
        move("d","p.x>=523")
        if v=="quota":
            wait("window.full")
            a.keyboard.up("Space")
            assert ev("valeFoes[0]?.hp===1&&!p.ridge.matron")
            shot("recusa");a.keyboard.down("Space")
        wait("p.ridge.matron")
        shot("vitoria")
    finally:a.keyboard.up("Space")
    c.set_offline(True);assert a.reload().from_service_worker
    wait("last>0&&p.vale.zone===9")
    assert ev("p.ridge.matron&&!valeFoes.length&&!p.ridge.chest")
    move("a","p.x<=390");move("s","p.y>=460")
    tap("Prisma do poente");tap("Esquerda")
    assert not ev("silkReady()")
    tap("Prisma do poente");tap("Direita")
    shot("prisma")
    a.reload();wait("last>0&&p.ridge.west===1")
    move("d","p.x>=648")
    tap("Prisma da nascente");tap("Cima")
    move("w","p.y<=263")
    shot("casulo")
    tap("Casulo");tap("Dividir o antídoto");tap("Voltar")
    assert ev("potionPower()")==power+15
    tap("Bolsa de Íris");shot("bolsa")
    if v!="67":
        tap("Levar os ovos");assert ev("p.nest68===1")
    tap("Voltar")
    move("s","p.y>=342");move("d","p.x>=762")
    gold=ev("p.gold")
    tap("Baú");tap("Recolher tesouro");tap("Baú")
    assert ev("p.gold")==gold+45
    move("a","p.x<=314");tap("Sair")
    wait("!crossing&&p.vale.zone===8")
    move("w","p.y<=602");move("d","p.x>=354");shot("ninho")
    if v!="67":
        tap("Ninho de seda");tap("Devolver os ovos");shot("premio")
        assert ev("p.nest68===2&&p.ridge.fish===2")
        tap("Voltar");a.reload();wait("last>0&&p.nest68===2")
        tap("Ninho de seda");assert not a.get_by_role("button",name="Devolver os ovos").count()
        tap("Voltar");move("d","p.x>=427");shot("ovos")
        move("a","p.x<=355")
    move("w","p.y<=388");move("d","p.x>=418")
    tap("Falar com Íris");shot("iris");tap("Voltar")
    move("d","p.x>=550")
    if v!="67":
        move("s","p.y>=415");move("d","p.x>=633")
        tap("Bancada");shot("bancada")
        pots=ev("p.pots");tap("Preparar poção • 2 peixes")
        assert ev("p.ridge.fish===0") and ev("p.pots")==pots+1
        move("a","p.x<=551")
    cross("w",7);cross("w",0)
    wait("!crossing&&p.vale.zone===0")
    a.reload();wait("last>0")
    assert ev("p.ridge.silk&&p.ridge.chest&&p.vale.zone===0&&p.watch.resin===2") and ev("potionPower()")==power+15
    assert old==ev("localStorage."+key+"") and not errors,errors
    print("OK • migração, combate, prismas, resgate, baú, aldeia, volta offline")
 except Exception:
    shot("falha52")
    print(ev("[$('use').textContent,!!crossing,p.ridge,valeFoes.map(e=>[e.id,e.x,e.y,e.hp])]"))
    raise
