"""Caminhada completa com personagem migrado e combate no rio."""
import sys, os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 url=sys.argv[1]
 old=len(sys.argv)>3
 version="60" if old else "61"
 opts=dict(proxy=dict(server=os.environ["HTTPS_PROXY"]),args=["--ignore-certificate-errors"]) if url.startswith("https") else {}
 b=w.chromium.launch(executable_path=sys.argv[2],**opts)
 c=b.new_context(viewport=dict(width=393,height=740),has_touch=True,is_mobile=True)
 a=c.new_page()
 a.set_default_timeout(45000)
 errors=[]
 a.on("pageerror",lambda e:(errors.append(str(e)),print(e)))
 key="elden59" if old else "elden60"
 a.add_init_script("if(!localStorage."+key+"&&!localStorage.elden"+version+")localStorage."+key+"=JSON.stringify({prologue:true,lv:20,hp:480,art:0,pots:5,blade:2,armor:2,time:9,ridge:{ore:1,fish:1},post59:3})")
 assert a.goto(url,timeout=80000).ok
 ev=a.evaluate
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 saved=ev("localStorage."+key)
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    wait(f'!crossing&&p.vale.zone==={z}')
 def shot(name):
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.ridge.wins,p.bell61,$("use").textContent]'))
    a.screenshot(path='/tmp/'+name+version+'.jpg',quality=83)
 def fight(i):
    a.keyboard.press("q")
    a.keyboard.down("Space")
    try:wait("p.ridge.wins&"+str(1<<i))
    finally:a.keyboard.up("Space")
 try:
    assert ev("p.lv===20&&p.post59===3")
    cross("s",7);move("s","p.y>=575");shot("estrada")
    move("s","p.y>=637")
    if not old:
        tap("Marco da Serra");shot("aviso");tap("Voltar")
    cross("s",8);move("s","p.y>=318");shot("aldeia")
    if not old:
        tap("Aldeia da Névoa");tap("O sino da ponte");shot("pedido");tap("Voltar")
    move("s","p.y>=508");move("d","p.x>=706")
    wait("valeFoes.find(e=>e.id===2)?.wind>0")
    shot("escudo")
    fight(2)
    move("d","p.x>=883");shot("ponte")
    move("d","p.x>=988")
    wait("valeFoes.find(e=>e.id===4)?.wind>0")
    shot("martelo")
    move("w","p.y<=426");wait("valeFoes.find(e=>e.id===4)?.wind<=0")
    shot("sino")
    if not old:assert ev("p.bell61===1")
    move("s","p.y>=495");fight(4)
    move("w","p.y<=426")
    shot("torre")
    if not old:
        tap("Sino da ponte");tap("Tocar sino")
        assert ev("p.bell61===2")
        c.set_offline(True)
        assert a.reload().from_service_worker
        wait('last>0&&p.bell61===2')
        tap("Sino da ponte")
        assert not a.get_by_role('button',name='Tocar sino').count()
        tap("Voltar")
    move("s","p.y>=508");move("a","p.x<=551")
    move("w","p.y<=318");shot("volta")
    if not old:
        tap("Aldeia da Névoa");tap("O sino da ponte");shot("escolha");tap("Receber minério")
        assert ev("p.bell61===3&&p.cargo61==='ore'&&p.ridge.ore===3&&p.ridge.fish===1")
        assert a.reload().from_service_worker
        wait("last>0&&p.bell61===3")
        tap("Aldeia da Névoa");tap("O sino da ponte");shot("memoria")
        assert "Receber" not in a.locator("#card").inner_text()
        tap("Voltar")
        move("s","p.y>=416");move("d","p.x>=631")
        tap("Bancada");tap("Forjar fio • 2 minérios")
        assert ev("p.ridge.smith===1&&p.ridge.ore===1")
        print("Forja",ev("[p.ridge.smith,p.ridge.ore,p.ridge.fish,p.cargo61]"))
        move("a","p.x<=551")
    cross("w",7)
    if not old:
        tap("Marco da Serra")
        assert "Travessia concluída" in a.locator("#card").inner_text()
        tap("Voltar")
    cross("w",0)
    assert ev("p.ridge.wins&16&&p.ridge.wins&4&&p.vale.zone===0")
    assert ev("localStorage."+key)==saved and not errors,errors
    print("OK")
 except Exception:
    shot("falha");print(ev("valeFoes"));raise
