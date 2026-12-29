"""Praça, ponte ou Porto. Acrescente before ao testar a versão anterior."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(45000)
 before=len(sys.argv)>4
 a.add_init_script("if(!localStorage.elden57)localStorage.elden57=JSON.stringify({prologue:true,lv:20,hp:480,herb:3,vale:{letter:3,resonance:10},pots:3,gold:56,party:true,time:9})".replace("elden57","elden56" if before else "elden57"))
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 key="localStorage.elden56" if before else "localStorage.elden57"
 old=ev(key)
 a.wait_for_function('last>0&&navigator.serviceWorker.controller')
 if not before:
    assert ev("p.lv===20&&p.gold===56&&p.lens58===0")
    assert ev("async()=>{const names=await caches.keys(); const k=names.find(s=>s.startsWith('eryndor-v60-'));return !!k&&(await (await caches.open(k)).keys()).length===3}")
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:a.wait_for_function(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    a.wait_for_function(f" !crossing&&p.vale.zone==={z}")
 wait=a.wait_for_function
 def shot(s):
    print(s,ev('[p.x,p.y,p.tide,p.hp,p.gold]'))
    a.screenshot(path='/tmp/'+s+('57' if before else '58')+'.jpg',quality=89)
 if sys.argv[3]=='ponte':
    move('d','p.x>=625');shot('ponte')
    move('d','p.x>=764');a.wait_for_timeout(1450);shot('bando')
    a.keyboard.down('Space');a.wait_for_timeout(2200);a.keyboard.up('Space');shot('luta')
    move('a','p.x<=380')
    assert ev("p.gold>56&&p.hp>0")
 else:
    cross('s',7);move('s','p.y>=307');move('a','!!crossing');wait('!crossing&&p.harbor')
    tap("Falar • Inês");tap("Aceitar • Maré de Âmbar")
    for x in [248,470,680]:
        move("d",f"p.x>={x}");tap("Acender lanterna")
    move("d","p.x>=902||dist(p,crab)<42")
    wait("crab.warn>0");shot("casco")
    wait("crab.turn===1&&crab.warn>0");shot("faixa")
    a.keyboard.press("q");a.keyboard.down("Space")
    try:wait("p.tide===2")
    finally:a.keyboard.up("Space")
    move('d','p.x>=988');move('s','p.y>=390');shot('praia')
    if not before:
        tap("Examinar destroços");shot("lente");tap("Guardar a lente")
        assert ev("p.lens58===1")
        c.set_offline(True);assert a.reload().from_service_worker;wait("last>0&&p.lens58===1")
        move("a","p.x<=731");tap("Falar • Luz");shot("escolha");tap("Iluminar o cais")
        assert ev("p.lens58===2")
        tap("Falar • Luz");shot("memoria");tap("Voltar")
        move("w","p.y<=323");move("a","p.x<=324");tap("Falar • Nilo");shot("nilo");tap("Poção • 6")
        assert ev("p.gold===50&&p.pots===4");shot("boia")
        move("a","p.x<=150");tap("Falar • Inês");tap("Receber 75 moedas e broche")
        cross("a",7);move("d","p.x>=549");cross("w",0)
        move("w","p.y<=363");assert a.reload().from_service_worker;wait("last>0")
        assert ev("p.tide===3&&p.gold===125&&p.lens58===2&&!p.harbor&&!p.vale.zone")
 assert ev(key)==old and not errors,errors
 print("OK")
