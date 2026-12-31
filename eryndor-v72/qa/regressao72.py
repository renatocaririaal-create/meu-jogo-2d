"""Vale • Cripta e Templo até Ravi, por comandos."""
import sys,os
url,v=sys.argv[1:3]
key="elden71"
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',**(dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}))
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(95000)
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
    a.screenshot(path='/tmp/qa72-'+name+v+'.jpg',quality=86)
 wait=a.wait_for_function
 try:
    assert ev("p.lv===20&&p.party&&p.grove===3&&p.channel===3")
    cross("s",7)
    move("s","p.y>=307");cross("d",1)
    for id,x,label in [(0,511,"Cripta de Gelo"),(2,1461,"Templo Solar")]:
        move("d",f"p.x>={x}");shot("porta"+str(id));tap(label)
        wait(f"p.vale.zone==={2 if id==0 else 3}")
        move("d","p.x>=200");shot("sala"+str(id))
        move("d","p.x>=247");wait("valeFoes[0]?.wind>0");shot("mira"+str(id))
        wait("valeFoes[0]?.wind<=0");shot("golpe"+str(id))
        if v=="quota" and id==0:
            ev("""()=>{const write=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){
              if(k==="elden72"&&(JSON.parse(v).vale.victories&1)&&!window.blocked){window.blocked=true;throw new DOMException("Quota","QuotaExceededError")}
              write.call(this,k,v)}}""")
            a.keyboard.down("Space");wait("window.blocked");a.keyboard.up("Space")
            assert ev("!hasWin(0)&&valeFoes[0].hp===1");shot("falha")
        a.keyboard.down("Space")
        move('d','p.x>=313');wait(f"hasWin({id})");a.keyboard.up("Space");shot("fim"+str(id))
        move("a","p.x<=112");tap("Sair");wait("p.vale.zone===1")
    move("d","p.x>=1660");tap("Ravi");shot("ravi")
    if v!="66":
        tap("A liga do eclipse");shot("pergunta")
        tap("Na borda do anel");shot("erro")
        assert ev("!p.alloy67&&p.pots===3")
        tap("Tentar de novo");tap("No centro do anel");shot("premio")
        assert ev("p.alloy67&&p.pots===5")
        c.set_offline(True);assert a.reload().from_service_worker;wait("last>0")
        assert ev("p.alloy67&&p.pots===5&&p.vale.victories===5&&p.vale.zone===1")
        tap("Ravi");tap("A liga do eclipse");shot("memoria")
        assert ev("p.pots===5&&document.body.innerText.includes('Liga ativa')")
        print(ev("caches.keys()"))
    assert ev("localStorage."+key)==old and not errors
 finally:
    shot("estado")
    print(ev("document.body.innerText")[:450])
    b.close()
