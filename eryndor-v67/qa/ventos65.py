"""Elden, Estradas e Trevo. Perfil de teste com patrulha em pausa."""
import sys,os
from playwright.sync_api import sync_playwright
url,ver=sys.argv[1:3]
with sync_playwright() as w:
 opts=dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}
 b=w.chromium.launch(executable_path='/tmp/chromium',**opts)
 c=b.new_context(viewport=dict(width=393,height=740),has_touch=True,is_mobile=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(34000)
 key='elden63' if ver=='64' else 'elden64'
 a.add_init_script('if(!localStorage.'+key+')localStorage.'+key+'=JSON.stringify({prologue:true,gold:37,q:4,caveQuest:1,dead:[4],vow:"mira",party:true,echo:true,knot63:1,lv:18,hp:400,armor:2,blade:2,pots:3})')
 assert a.goto(url,timeout=75000).ok
 ev=a.evaluate
 wait=a.wait_for_function
 wait("last>0")
 company=ev("""()=>{const d=newCompany();for(const h of d.heroes){h.think=150;h.life.next=150;if(h.zone===7)h.zone=0};return JSON.stringify(d)}""")
 a.add_init_script("if(!localStorage.fixture65){localStorage.fixture65=1;localStorage.removeItem('elden"+("64" if ver=="64" else "65")+"');localStorage."+key+"=JSON.stringify({...JSON.parse(localStorage."+key+"),company:"+company+"})}")
 a.reload()
 old=ev('localStorage.'+key)
 wait('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap(timeout=6500)
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def shot(name):
    print(name,ev('[p.x,p.y,p.hp,p.vale.zone,p.gold,p.wind65,p.company.beasts.slice(4,6).map(w=>[w.hp,w.warn,w.prey])]'))
    a.screenshot(path='/tmp/'+name+ver+'.jpg',quality=86)
 def cross(k,z):
    move(k,"!!crossing");wait(f"!crossing&&p.vale.zone==={z}")
 try:
    cross("s",7)
    move("s","p.y>=310");shot("norte")
    move("s","p.y>=587");shot("sul")
    move("d","p.x>=687")
    wait("p.company.beasts[5].warn>0");shot("presa")
    wait("p.company.beasts[5].warn<=0");shot("bote")
    a.keyboard.down("Space");move("d","p.x>=715");wait("p.company.beasts[5].hp<=0");a.keyboard.up("Space")
    shot("queda")
    move("d","p.x>=820");move("w","p.y<=450");shot("mirante")
    tap("Mirante");shot("aviso")
    if ver=="64":tap("Voltar")
    else:
        tap("O recado do vento");shot("papel");tap("Guardar bilhete")
        assert ev("p.wind65===1")
        c.set_offline(True)
        assert a.reload().from_service_worker
        wait("last>0&&p.wind65===1&&p.vale.zone===7")
        shot("retomada")
    move("w","p.y<=314");cross("d",1)
    move("d","p.x>=158");shot("trevo")
    tap("Iara");shot("iara")
    if ver!="64":
        tap("O recado do vento");shot("escolha")
        tap("Receber ervas");wait("p.wind65===2")
        assert ev("p.pots===5&&windHeal65()===6&&JSON.parse(localStorage.elden65).wind65===2")
        tap("Iara");shot("memoria")
    tap("Voltar")
    cross("a",7)
    if ver!="64":
        move("a","p.x<=825");move("s","p.y>=446");tap("Mirante");tap("O recado do vento");shot("fim")
        tap("Voltar");tap("Voltar");move("w","p.y<=312")
    move("a","p.x<=552");c.set_offline(True)
    assert a.reload().from_service_worker
    wait("last>0&&p.vale.zone===7");cross("w",0)
    assert old==ev("localStorage."+key) and not errors
    if ver!="64":assert ev("p.wind65===2&&windHeal65()===0&&p.pots===5")
    print("OK")
 except:
    shot("erro");print(ev("document.body.innerText")[:450]);raise
