"""Bruma • Asa e Ferrão, por comandos."""
import sys,os
url,v=sys.argv[1:3]
key="elden65" if v=="66" else "elden66"
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',**(dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}))
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(45000)
 a.add_init_script("if(!localStorage."+key+")localStorage."+key+"=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,armor:2,blade:2,maxBlade:2,maxArmor:2,channel:3,pots:3,gold:56,party:true,time:9})")
 assert a.goto(sys.argv[1],timeout=45000).ok
 ev=a.evaluate
 old=ev('localStorage.'+key+'')
 a.wait_for_function('last>0&&navigator.serviceWorker.controller')
 def move(k,cond):
    a.keyboard.down(k)
    try:a.wait_for_function(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    a.wait_for_function(f'!crossing&&p.vale.zone==={z}')
 def shot(name):
    a.wait_for_timeout(40)
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.bruma.wins,valeFoes[0]?.wind]'))
    a.screenshot(path='/tmp/'+name+v+'.jpg',quality=86)
 wait=a.wait_for_function
 try:
    assert ev("p.vale.zone===0&&p.lv===20&&p.party&&p.grove===3&&p.channel===3")
    cross("s",7)
    move('s','p.y>=580')
    cross('d',4)
    assert ev("valeFoes.length===2&&valeFoes.every(e=>!e.echo)&&p.bruma.wins===0")
    move('d','p.x>=154')
    move('s','p.y>=490')
    for i,x in enumerate((225,859)):
        move('d',f'p.x>={x}')
        wait('valeFoes[0]?.wind>0')
        shot('bruma' if i==0 else 'ferrao')
        wait('valeFoes[0]?.wind<=0')
        a.keyboard.down('Space')
        try:
            for attempt in range(50):
                if ev(f'p.bruma.wins==={1 if i==0 else 3}'): break
                a.keyboard.press('q')
                a.wait_for_timeout(300)
            else: raise AssertionError('Combate sem vitória')
        finally:
            a.keyboard.up('Space')
        print(ev('[p.bruma.wins,p.hp,valeFoes.length]'))
    c.set_offline(True)
    assert a.reload().from_service_worker
    wait('last>0&&p.vale.zone===4')
    assert ev('p.bruma.wins===3&&!valeFoes.length')
    assert ev('localStorage.'+key)==old and not errors
    print('OK')
 finally:
    shot('fimbruma')
    print(ev('[p.bruma.wins,valeFoes]'))
    b.close()
