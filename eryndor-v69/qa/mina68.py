"""Veterano sintético com bônus ativo. Sem alterar posição ou estado em jogo."""
import sys, os
from playwright.sync_api import sync_playwright
url=sys.argv[1]
with sync_playwright() as w:
 opts=dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') and 'HTTPS_PROXY' in os.environ else {}
 b=w.chromium.launch(executable_path='/tmp/chromium',**opts)
 c=b.new_context(viewport=dict(width=393,height=740),has_touch=True,is_mobile=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:errors.append(str(e)))
 a.add_init_script('''if(!localStorage.elden67&&!localStorage.elden68)
 localStorage.elden67=JSON.stringify({prologue:true,lv:20,hp:480,time:9,ridge:{silk:true,wins:63},nest68:2})''')
 assert a.goto(url).ok
 ev=a.evaluate
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 saved=ev('localStorage.elden67')
 def state():return ev('[p.vale.zone,p.x,p.y,p.vale.days,p.ridge.ore,p.ridge.miner,p.ridge.mined,$("use").textContent,$("toast").textContent]')
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond,timeout=16000)
    finally:a.keyboard.up(k)
 def cross(z):
    move('s','!!crossing')
    wait(f'!crossing&&p.vale.zone==={z}')
    print(state())
 def tap():a.get_by_role('button',name='Minerar',exact=True).tap(timeout=4000)
 def check():
    assert state()[3:7]==[day,2,1,day]
    assert ev('p.nest68===2&&p.ridge.silk===true&&localStorage.elden67')==saved
 try:
    print(state())
    assert state()[0]==0 and state()[4:7]==[0,0,-1]
    cross(7)
    move('s','p.y>=637')
    cross(8)
    move('s','p.y>=508')
    move('d','p.x>=883')
    print(state())
    move('d','p.x>=1120')
    move('w','p.y<=288')
    print(state())
    day=state()[3]
    tap()
    print(state())
    check()
    assert '+1 de Íris' in state()[-1]
    a.screenshot(path='/tmp/mina68.jpg',quality=91)
    tap()
    check()
    assert 'Volte amanhã' in state()[-1]
    c.set_offline(True)
    assert a.reload().from_service_worker
    wait('last>0&&p.vale.zone===8')
    tap()
    print(state())
    check()
    assert 'Volte amanhã' in state()[-1] and not errors, errors
    print('OK • mineração, bônus, repetição antes e depois de recarregar offline')
 except Exception:
    print(state(),errors)
    a.screenshot(path='/tmp/erro-mina68.jpg')
    raise
