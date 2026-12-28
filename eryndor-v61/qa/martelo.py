"""Elden–Mina–Ivo. Única fixture é o save anterior, sem coordenadas."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(48000)
 before='before' in sys.argv
 key='elden53' if before else 'elden54'
 a.add_init_script('if(!localStorage.'+key+')localStorage.'+key+'=JSON.stringify({prologue:true,gold:37,q:4,caveQuest:3,dead:[4],vow:"luna",party:false,lv:16,hp:390,fieldTrial:4,armor:2,blade:2,pots:2,vale:{resonance:10},pennant:2})')
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 wait=a.wait_for_function
 old=ev('localStorage.'+key)
 wait('last>0&&navigator.serviceWorker.controller')
 assert ev('p.gold===37&&p.caveQuest===3&&p.lv===16')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def shot(name):
    print(name,ev('[p.x,p.y,p.hp,p.hammer,caveEnemies.map(e=>[e.hp,e.warn,e.openFor])]'))
    a.screenshot(path='/tmp/'+name+('54' if before else '55')+'.jpg',quality=85)
 try:
    a.keyboard.down("Space")
    move('d','p.x>=1180')
    a.keyboard.up("Space")
    shot('portal')
    tap("Entrar na mina")
    wait('p.inCave')
    a.keyboard.down('Space')
    move('d','p.x>=650')
    a.keyboard.up('Space')
    shot('mina')
    if before:
        assert not errors
        sys.exit()
    move('d','p.x>=696')
    wait('caveEnemies[3].warn>.5')
    shot('aviso')
    wait('caveEnemies[3].warn<.41')
    a.locator('#guard').tap()
    wait('caveEnemies[3].openFor>0')
    shot('defesa')
    a.keyboard.down('Space')
    wait('p.hammer===1')
    a.keyboard.up('Space')
    shot('vitoria')
    tap('Voltar')
    c.set_offline(True)
    a.reload()
    wait('last>0&&p.inCave&&p.hammer===1&&caveEnemies.length===3')
    a.keyboard.down('Space')
    move('a','p.x<=100')
    a.keyboard.up('Space')
    tap('Sair da mina')
    move('a','p.x<=570')
    shot('ponte')
    tap('Falar • Ivo')
    tap('Martelo de Ivo')
    shot('ivo')
    tap('Entregar martelo')
    shot('premio')
    tap('Voltar')
    a.reload()
    wait('last>0&&p.hammer===2')
    assert old==ev('localStorage.'+key) and not errors
    print("OK migração, defesa, vitória, retorno, entrega e recargas offline")
 except Exception:
    shot("falha")
    raise
