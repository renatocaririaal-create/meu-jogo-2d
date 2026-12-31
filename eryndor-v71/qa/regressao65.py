"""Chromium móvel. Via norte com patrulha normal, sem reposicionar ninguém."""
import os,sys
from playwright.sync_api import sync_playwright
url=sys.argv[1]
ver=sys.argv[2] if len(sys.argv)>2 else '65'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'))
 c=b.new_context(viewport=dict(width=393,height=740),has_touch=True,is_mobile=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(120000)
 key='elden63' if ver=='64' else 'elden64'
 a.add_init_script('if(!localStorage.'+key+')localStorage.'+key+'=JSON.stringify({prologue:true,gold:9,q:4,caveQuest:1,dead:[4],vow:"mira",party:true,echo:true,knot63:1,lv:18,hp:400,armor:2,blade:2,pots:3})')
 assert a.goto(url).ok
 ev=a.evaluate
 wait=a.wait_for_function
 old=ev('localStorage.'+key)
 wait('last>0&&navigator.serviceWorker.controller')
 assert ev("p.gold===9&&p.lv===18&&p.knot63===1&&p.pots===3")
 def tap(name):a.get_by_role('button',name=name,exact=True).tap(timeout=7000)
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def shot(name):
    print(name,ev('[p.x,p.y,p.vale.zone,p.gold,p.pots,p.wind65,p.company.clock]'),flush=True)
    a.screenshot(path='/tmp/qa'+name+ver+'.jpg',quality=86)
 def cross(k,z):
    move(k,"!!crossing");wait(f"!crossing&&p.vale.zone==={z}")
 try:
    cross("s",7)
    move("s","p.y>=310");move("d","p.x>=820");move("s","p.y>=446")
    tap("Mirante");shot("sino")
    if ver=="64":tap("Voltar")
    else:
        tap("O recado do vento");tap("Guardar bilhete")
        assert ev("p.wind65===1")
    move("w","p.y<=314");cross("d",1)
    move("d","p.x>=158")
    tap("Iara")
    if ver!="64":
        tap("O recado do vento");tap("Voltar");tap("O recado do vento")
        before=ev('p.gold')
        # Falha somente o primeiro registro da decisão. O diálogo deve reverter a concessão.
        ev("""()=>{const put=Storage.prototype.setItem;
          Storage.prototype.setItem=function(k,v){
            if(k==="elden65"&&JSON.parse(v).wind65===3){
              Storage.prototype.setItem=put;
              window.refused65=true;
              throw new DOMException("Disco cheio","QuotaExceededError");
            }
            return put.call(this,k,v);
          }
        }""")
        tap("Receber moedas")
        assert ev("window.refused65 && p.wind65===1 && JSON.parse(localStorage.elden65).wind65===1")
        assert ev('p.gold')==before
        shot("quota")
        tap("Iara");tap("O recado do vento")
        tap("Receber moedas")
        assert ev("p.wind65===3&&p.pots===3&&windHeal65()===0") and ev("p.gold")==before+16
        c.set_offline(True)
        assert a.reload().from_service_worker
        wait("last>0&&p.vale.zone===1&&p.wind65===3")
        tap("Iara")
        assert "O recado do vento" not in a.locator("#card").inner_text()
        assert ev('p.gold')==before+16
    shot("iara");tap("Voltar")
    move("d","p.x>=660");tap("Nilo");shot("nilo")
    if ver!="64":assert "duas badaladas" in a.locator("#card").inner_text()
    tap("Voltar")
    move("d","p.x>=2180");tap("Lira");shot("lira")
    price=8 if ver=="64" else 6
    money=ev("p.gold")
    tap("Comprar poção • "+str(price))
    assert ev("p.gold")==money-price and ev("p.pots===4")
    c.set_offline(True)
    assert a.reload().from_service_worker
    wait("last>0&&p.vale.zone===1")
    assert ev("p.gold")==money-price and ev("p.pots===4")
    tap("Lira");shot("compra")
    assert old==ev("localStorage."+key) and not errors
    print("OK")
 except:
    shot("erro");print(ev("document.body.innerText")[:450]);raise
