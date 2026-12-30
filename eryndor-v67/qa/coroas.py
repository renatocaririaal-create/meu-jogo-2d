"""Da praça aos dois ecos e de volta, sem alterar posição ou inimigos."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(40000)
 a.add_init_script("if(!localStorage.elden52)localStorage.elden52=JSON.stringify({prologue:true,lv:20,hp:480,art:0,vale:{victories:15,ring:true,sun:true},ridge:{silk:true},pots:5,mill:2,time:9})")
 assert a.goto(sys.argv[1],timeout=60000).ok
 ev=a.evaluate
 old=ev('localStorage.elden52')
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
    a.screenshot(path='/tmp/'+name+'.png')
 try:
    assert ev('p.ridge.silk&&p.lv===20&&talentPoints()===4')
    cross("s",7);move("s","p.y>=307");cross("d",1)
    for id,x,label in [(1,511,"Cripta de Gelo"),(3,1461,"Templo Solar")]:
        move("d",f"p.x>={x}")
        tap(label)
        wait(f"p.vale.zone==={2 if id==1 else 3}")
        move("d","p.x>=470")
        shot("selo"+str(id))
        tap("Selo da coroa");tap("Desafiar eco")
        move("d","p.x>=584")
        wait("valeFoes[0]?.wind>0")
        shot("aviso"+str(id))
        wait("valeFoes[0]?.open>t")
        shot("brecha"+str(id))
        wait("valeFoes[0]?.turn===2")
        shot("ataque"+str(id))
        move("s","p.y>=407")
        wait("valeFoes[0]?.open>t")
        move("w","p.y<=346")
        a.keyboard.press("q")
        a.keyboard.down("Space")
        try:wait(f"tuned({id})")
        finally:a.keyboard.up("Space")
        assert ev("p.vale.victories===15&&talentPoints()===4&&p.xp===0")
        c.set_offline(True)
        assert a.reload().from_service_worker
        wait(f"last>0&&tuned({id})")
        move("a","p.x<=477")
        tap("Selo da coroa")
        assert "Desafiar eco" not in a.locator("#card").inner_text()
        tap("Voltar")
        move("a","p.x<=124");tap("Sair")
        wait("p.vale.zone===1")
    cross("a",7);move("a","p.x<=552");cross("w",0)
    assert ev("p.vale.resonance===10&&p.ridge.silk&&p.vale.zone===0")
    assert ev("localStorage.elden52")==old
    assert not errors,errors
    print("OK • dois ecos, talentos, migração, retorno offline")
 except Exception:
    shot("falha53")
    print(ev("[p.vale,valeFoes,$('use').textContent]"))
    raise
