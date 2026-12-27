"""Cenários isolados de toque, armazenamento indisponível e recuperação."""
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=320,height=568),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:errors.append(str(e)))
 a.set_default_timeout(20000)
 a.add_init_script("if(!localStorage.elden50)localStorage.elden50=JSON.stringify({coast:true,x:485,y:345,prologue:true,party:true,lightMode:true,beacon:true,tide:3})")
 a.goto(sys.argv[1])
 ev=a.evaluate
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 tap("Falar • Dina");tap("Conduzir canoa")
 d=c.new_cdp_session(a)
 def row(dx,dy,until):
    q=a.locator('#stick').bounding_box()
    point=dict(x=q['x']+q['width']/2+dx,y=q['y']+q['height']/2+dy)
    d.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[point]))
    try:wait(until)
    finally:d.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
 row(-30,0,"pilot.x<.21")
 a.screenshot(path='/tmp/remo50.png')
 ev("""()=>{window.write=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw Error("sem espaço")}}""")
 row(0,-30,"pilot.bump>0&&!saved")
 assert ev("p.channel===0&&p.coast&&p.tide===3&&p.beacon")
 ev("()=>{Storage.prototype.setItem=window.write}")
 row(0,-30,"p.channel===1")
 assert ev("JSON.parse(localStorage.elden55).channel===1")
 print("OK toque, modo leve, erro de gravação e retomada")
 a.add_init_script("""const data=JSON.parse(localStorage.elden55);data.channel=3;localStorage.elden55=JSON.stringify(data)""")
 a.reload()
 wait("last>0&&p.channel===3")
 tap("Barca para Âmbar");tap("Viajar para Âmbar")
 wait("!!crossing")
 ev("""()=>{Storage.prototype.setItem=function(){throw Error("sem espaço")}}""")
 wait("!crossing")
 assert ev("p.coast&&!p.harbor&&!saved&&p.channel===3&&p.x===485&&p.tide===3")
 assert not errors,errors
 print("OK travessia cancelada sem perder desbloqueio")
