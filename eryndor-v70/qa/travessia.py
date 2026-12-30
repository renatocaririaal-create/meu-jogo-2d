"""Da praça a Aster ou ao castelo, sem alterar coordenadas."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(90000)
 before='before' in sys.argv
 key='elden55' if before else 'elden56'
 a.add_init_script('if(!localStorage.'+key+')localStorage.'+key+'=JSON.stringify({prologue:true,lv:24,hp:540,vale:{letter:3},pots:3,time:9,hammer:2,caveQuest:3})')
 assert a.goto(sys.argv[1],timeout=60000).ok
 ev=a.evaluate
 old=ev('localStorage.'+key)
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    wait(f'!crossing&&p.vale.zone==={z}')
 def shot(name):
    print(name,ev('[p.vale.zone,p.x,p.y,p.herb,p.hp,p.pots,$("use").textContent]'))
    a.screenshot(path='/tmp/'+name+('56' if before else '57')+'.jpg',quality=78)
 try:
    assert ev('p.lv===24&&p.vale.letter===3')
    cross('s',7)
    if 'feira' in sys.argv:
        move('s','p.y>=307');cross('d',1)
        move('d','p.x>=825');shot('curva')
        move('d','p.x>=2175');shot('praca')
        move('d','p.x>=2370')
        tap('Tova');shot('tova');tap('Aceitar • Rota da Lua')
        move('d','p.x>=2510');shot('moinho')
        if not before:
            a.wait_for_timeout(760);shot('giro')
        move('d','p.x>=2620');shot('cogumelo')
        a.keyboard.down('Space');wait('hasWin(4)');a.keyboard.up('Space')
        move('d','p.x>=2960');shot('goblin')
        a.keyboard.down('Space');wait('hasWin(5)');a.keyboard.up('Space')
        move('d','p.x>=3050');shot('casa')
        move('a','p.x<=2390')
        tap('Tova');shot('retorno');tap('Receber Frasco Estelar')
        wait('p.vale.fair===2')
    else:
        move('s','p.y>=586');cross('d',4)
        move('d','p.x>=545');move('w','p.y<=295')
        tap('Entrar no castelo');wait('!crossing&&p.vale.zone===10')
        move('w','p.y<=320');move('a','p.x<=346');shot('biblioteca')
        if not before:
            tap('Biblioteca');tap('Ler carta de Tova');shot('carta');tap('Voltar');tap('Voltar')
        move('d','p.x>=753');shot('armas')
        tap('Arsenal');shot('painel')
        if not before:
            tap('Arco');shot('arco');tap('Equipar Arco');wait('p.art===2&&p.reserve===0')
    c.set_offline(True)
    assert a.reload().from_service_worker
    wait('last>0')
    assert ev('p.vale.fair===2' if 'feira' in sys.argv else 'p.vale.zone===10')
    if not before and 'castelo' in sys.argv:assert ev('p.art===2&&p.reserve===0')
    assert old==ev('localStorage.'+key) and not errors
    print('OK migração, percurso, persistência offline')
 except Exception:
    shot('falha'+sys.argv[3]);raise
