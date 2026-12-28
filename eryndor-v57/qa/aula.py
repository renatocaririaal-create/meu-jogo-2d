"""Aula do Trevo e Cripta pelos controles. Perfil sintético após a abertura da escola."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(40000)
 before='before' in sys.argv
 key='elden54' if before else 'elden55'
 a.add_init_script('if(!localStorage.'+key+')localStorage.'+key+'=JSON.stringify({prologue:true,lv:15,hp:104,vale:{letter:3},pots:3,time:9,hammer:2,caveQuest:3})')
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
    a.screenshot(path='/tmp/'+name+('55' if before else '56')+'.jpg',quality=78)
 try:
    assert ev('p.vale.letter===3&&p.hammer===2')
    cross("s",7);move("s","p.y>=307");cross("d",1)
    move('d','p.x>=150')
    shot('trevo')
    tap('Iara')
    shot('aula')
    if before:tap('Voltar')
    else:
        tap('Aula de campo');tap('Começar aula')
        wait('p.herb===1')
    move('d','p.x>=285')
    shot('jardim')
    if not before:
        wait("Math.cos(t*1.48)>.88");shot("voo")
        wait("Math.cos(t*1.48)<-.75");shot("pouso")
    if not before:
        tap('Examinar flor');tap('Anotar')
        assert ev('p.herb===1')
        move('d','p.x>=350')
        tap('Examinar flor');tap('Anotar')
        wait('p.herb===2')
        c.set_offline(True)
        assert a.reload().from_service_worker
        wait('last>0&&p.herb===2')
        move('a','p.x<=155')
        tap('Iara');tap('Aula de campo');shot('licao');tap('Concluir aula')
        wait('p.herb===3')
    move('d','p.x>=513')
    tap('Cripta de Gelo')
    wait('p.vale.zone===2')
    move('d','p.x>=208')
    wait('valeFoes[0].wind>0')
    shot('morcego')
    if not before:assert ev("$('quickHeal').classList.contains('herbal')")
    wait('p.hp<104')
    hp=ev('p.hp')
    a.locator('#quickHeal').tap()
    shot('cura')
    if not before:wait("!$('quickHeal').classList.contains('herbal')")
    assert ev('p.hp')-hp==(50 if before else 65)
    a.keyboard.down('Space')
    wait('hasWin(0)')
    a.keyboard.up('Space')
    if not before:
        assert a.reload().from_service_worker
        wait('last>0&&p.herb===3&&hasWin(0)')
    assert old==ev('localStorage.'+key) and not errors
    print('OK • escola, cripta, combate e poção')
 except Exception:
    shot('falha')
    raise
