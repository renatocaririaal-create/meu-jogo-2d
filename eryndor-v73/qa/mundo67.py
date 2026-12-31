"""Da praça aos dois abrigos e de volta ao vale, sem alterar posição ou inimigos."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(35000)
 a.add_init_script("if(!localStorage.elden66)localStorage.elden66=JSON.stringify({prologue:true,lv:20,hp:480,art:0,vale:{victories:15,ring:true,sun:true},ridge:{silk:true},pots:5,mill:2,time:9})")
 assert a.goto(sys.argv[1],timeout=60000).ok
 ev=a.evaluate
 key="localStorage.elden66"
 old=ev(key)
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
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.vale.resonance,valeFoes[0]?.pattern,p.vale.victories]'))
    a.screenshot(path='/tmp/mt67f'+name+"67"+".jpg",quality=86)
 try:
    assert ev('p.ridge.silk&&p.lv===20&&talentPoints()===4')
    cross("s",7);move("s","p.y>=307");cross("d",1)
    for id,x,label in [(1,511,"Cripta de Gelo"),(3,1461,"Templo Solar")]:
        move("d",f"p.x>={x}")
        shot("portal"+str(id));tap(label)
        wait(f"p.vale.zone==={2 if id==1 else 3}")
        move("d","p.x>=199"); shot("entry"+str(id))
        move("d","p.x>=346" if id==1 else "p.x>=505")
        shot("hall"+str(id))
        move("w" if id==1 else "s","p.y<=145" if id==1 else "p.y>=513")
        shot("room"+str(id))
        assert ev("atArchive60()")
        move("s" if id==1 else "w","p.y>=343" if id==1 else "p.y<=344")
        move("a","p.x<=90")
        print(ev("$('use').textContent"))
        assert ev("valeTarget().exit")
        a.locator('#use').tap()
        wait("p.vale.zone===1")
    assert ev(key)==old
    assert not errors
 except:
    shot("error");print(ev("$('use').textContent"));raise
