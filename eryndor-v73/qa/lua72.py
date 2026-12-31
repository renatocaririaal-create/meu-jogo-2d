"""Elden até a Trilha da Lua e retorno a Nilo, por comandos."""
import sys,os
url,v=sys.argv[1:3]
key="elden70" if v=="71" else "elden71"
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',**(dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}))
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(100000)
 a.add_init_script("if(!localStorage."+key+")localStorage."+key+"=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,armor:2,blade:2,maxBlade:2,maxArmor:2,channel:3,pots:3,gold:56,party:true,time:9})")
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
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.vale.victories,valeFoes[0]?.wind]'))
    a.screenshot(path='/tmp/lua-'+name+v+'.jpg',quality=86)
 wait=a.wait_for_function
 try:
    assert ev("p.lv===20&&p.party&&p.grove===3&&p.channel===3")
    cross("s",7)
    move("s","p.y>=307");cross("d",1)
    def walk(x):
        if ev('p.x')<x: move('d',f'p.x>={x}')
        else: move('a',f'p.x<={x}')
    def fight(i,x):
        walk(x)
        wait(f'valeFoes.some(e=>e.id==={i}&&e.wind>.48)',timeout=22000)
        shot('aviso'+str(i))
        if i==5: move("s","p.y>=395")
        wait(f'valeFoes.some(e=>e.id==={i}&&e.wind<=0)')
        shot('golpe'+str(i))
        if i==5 and v!="71": assert ev("valeFoes.some(e=>e.id===5&&e.open>t)")
        a.keyboard.down('Space')
        try:
            for _ in range(130):
                done,dx,dy,ready=ev(f"()=>{{let e=valeFoes.find(e=>e.id==={i});return [hasWin({i}),e?.x-p.x,e?.y-p.y,magic<=0]}}")
                if done: break
                if ready and dx*dx+dy*dy<6000:a.keyboard.press('q')
                keys=[]
                if abs(dx)>17:keys.append('d' if dx>0 else 'a')
                if abs(dy)>17:keys.append('s' if dy>0 else 'w')
                for k in keys:a.keyboard.down(k)
                a.wait_for_timeout(90)
                for k in keys:a.keyboard.up(k)
            assert done,i
        finally:a.keyboard.up('Space')
        if ev('p.y>345'):move('w','p.y<=345')
        else:move('s','p.y>=345')
    walk(660);shot('aster')
    walk(1940);shot('feira')
    walk(2378);tap("Tova");shot("tova");tap("Aceitar • Rota da Lua")
    fight(4,2550);fight(5,2870)
    walk(2380);tap("Tova");tap("Receber Frasco Estelar")
    walk(2000);tap("Bram");tap("Aceitar caçada")
    fight(6,2690)
    walk(2000);before=ev('p.gold');tap('Bram');shot('bram');tap('Receber 90 moedas')
    assert ev('p.gold')==before+90
    if v!="71":
        tap('Bram');tap('Levar manifesto')
        assert ev('p.carga72===1')
    c.set_offline(True);assert a.reload().from_service_worker;wait('last>0&&p.vale.moss===2')
    walk(660);tap('Nilo');shot('nilo')
    if v!="71":
        pots=ev('p.pots')
        tap("Manifesto da Lua");shot("pistas")
        tap("Botica");tap("Tentar de novo")
        assert ev('p.carga72===1')
        tap("Fornos comunitários");shot("fornos");tap("Voltar")
        assert a.reload().from_service_worker;wait('last>0&&p.carga72===2')
        tap("Nilo");tap("Manifesto da Lua");shot("memoria")
        assert ev('p.pots')==pots+2 and ev('p.gold')==before+90
    assert ev("localStorage."+key)==old and not errors,errors
    print('OK')
 finally:
    print(errors,ev("[p.x,p.y,p.vale.zone,$('use').textContent,$('card').innerText.slice(0,80)]"))
    b.close()
