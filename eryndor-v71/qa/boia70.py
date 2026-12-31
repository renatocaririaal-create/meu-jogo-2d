"""De Elden até a boia perdida pelo porto."""
import sys,os
url,v=sys.argv[1:3]
key='elden68' if v=='69' else 'elden69'
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',**(dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}))
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(60000)
 a.add_init_script("if(!localStorage."+key+")localStorage."+key+"=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,watch:{resin:2},pots:3,gold:56,armor:2,blade:2,tide:0,lamps:0,channel:3,time:9})")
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
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.tide,p.buoy70]'))
    a.screenshot(path='/tmp/'+name+v+'.jpg',quality=87)
 wait=a.wait_for_function
 try:
    cross("s",7)
    move("s","p.y>=307");move("a","!!crossing");wait("!crossing&&p.harbor")
    tap("Falar • Inês");tap("Aceitar • Maré de Âmbar")
    for i,x in enumerate([250,472,681]):
        move("d",f"p.x>={x}");shot("luz"+str(i))
        tap("Acender lanterna");assert ev("litCount()")==i+1
    move("d","p.x>=880");wait("crab.warn>0");shot("circulo")
    move("a","p.x<=803");wait("crab.turn===1")
    move("d","p.x>=845");wait("crab.warn>0");shot("linha")
    move("s","p.y>=404");wait("crab.turn>=2");shot("golpe")
    a.keyboard.down("Space")
    try:
        for j in range(70):
            if ev("p.tide===2"):break
            for k in ev("[p.x<crab.x-26?'d':p.x>crab.x+26?'a':'',p.y<crab.y-20?'s':p.y>crab.y+20?'w':'']"):
                if k:a.keyboard.press(k,delay=115)
            a.keyboard.press("q");a.wait_for_timeout(110)
    finally:a.keyboard.up("Space")
    assert ev("p.tide===2&&quantity('Pérola da maré')===1")
    move("d","p.x>=991");move("w","p.y<=319");shot("praia")
    if v!="69":
        tap("Recolher boia");tap("Guardar boia")
        assert ev("p.buoy70===1")
    move("s","p.y>=388");move("a","p.x<=415")
    tap("Barca para Lúmen");tap("Viajar para Lúmen");wait("p.coast&&!crossing")
    shot("lumen")
    if v=="69":sys.exit()
    tap("Falar • Dina");tap("Sino das Andorinhas");shot("sino")
    tap("Frete · +60 moedas");tap("Voltar")
    assert ev("p.buoy70===1&&p.gold===56")
    tap("Salvamento · +2 poções e cura total");tap("Confirmar Salvamento")
    assert ev("p.buoy70===2&&p.pots===5&&p.hp===max()")
    shot("diario")
    tap("Voltar");tap("Voltar")
    c.set_offline(True)
    assert a.reload().from_service_worker;wait("last>0&&p.coast")
    shot("boia")
    tap("Barca para Âmbar");tap("Sino das Andorinhas");tap("Voltar")
    tap("Viajar para Âmbar");wait("p.harbor&&!crossing")
    move("a","p.x<=158")
    tap("Falar • Inês");tap("Receber 75 moedas e broche")
    assert ev("p.tide===3&&p.gold===131&&p.pots===5&&p.buoy70===2")
    move("a","!!crossing");wait("!crossing&&p.vale.zone===7")
    move("d","p.x>=549");cross("w",0)
    assert ev("localStorage."+key)==old and not errors
    shot("volta");print("OK")
 finally:
    print(errors,ev("[p.x,p.y,p.tide,crab,document.body.innerText]"))
