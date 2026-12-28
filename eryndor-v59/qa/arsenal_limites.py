"""Perfil sintético no Arsenal. Nenhuma alteração de posição durante a sessão."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    b=w.chromium.launch(executable_path=sys.argv[2])
    c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
    a=c.new_page()
    errors=[]
    a.on("pageerror",lambda e:errors.append(str(e)))
    a.set_default_timeout(15000)
    a.add_init_script('if(!localStorage.elden56)localStorage.elden56=JSON.stringify({prologue:true,lv:15,hp:380,pots:2,gold:8,x:750,y:320,vale:{zone:10},art:0,reserve:1})')
    assert a.goto(sys.argv[1]).ok
    a.wait_for_function("last>0&&ridgeNear()==='Arsenal'")
    ev=a.evaluate
    def tap(name):
        (a if name=="Arsenal" else a.locator("#card")).get_by_role("button",name=name,exact=True).tap()
    old=ev('localStorage.elden56')
    def open_rack():
        tap('Arsenal')
        tap('Arco')
    def check(main,backup):
        state=[main,backup,8,2]
        assert ev('[p.art,p.reserve,p.gold,p.pots]')==state
        assert ev('((q)=>[q.art,q.reserve,q.gold,q.pots])(JSON.parse(localStorage.elden59))')==state
        assert ev("""['hit','swap'].every((id,i)=>{
            const art=disciplines[i?p.reserve:p.art],el=$(id);
            return el.getAttribute('aria-label')===(i?'Trocar para ':'')+art[0] &&
                   el.querySelector('path').getAttribute('d')===art[5]
        })""")
    open_rack()
    check(0,1)
    ev("""window.original=Storage.prototype.setItem;
        Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};void 0""")
    tap("Equipar Arco")
    check(0,1)
    assert ev('$("toast").textContent.includes("Falha ao salvar")')
    print("Falha revertida • Espada, Adagas, saldo e controles preservados")
    ev("Storage.prototype.setItem=window.original;void 0")
    open_rack()
    a.get_by_role('button',name='Equipar Arco',exact=True).evaluate('el=>{window.stale=el}')
    tap("Equipar Arco")
    check(2,0)
    open_rack()
    assert a.get_by_role('button',name='Equipar Arco',exact=True).count()==0
    ev('window.stale.onclick()')
    assert ev('!$("modal").hidden')
    check(2,0)
    tap('Voltar')
    tap('Adagas')
    tap('Equipar Adagas')
    check(1,2)
    ev('window.stale.onclick()')
    check(1,2)
    print('Repetição e botão antigo inofensivos • Adagas, Arco')
    a.wait_for_function("navigator.serviceWorker.controller")
    c.set_offline(True)
    assert a.reload().from_service_worker
    a.wait_for_function("last>0&&ridgeNear()==='Arsenal'")
    check(1,2)
    assert old==ev('localStorage.elden56') and not errors,errors
    print('Recarga offline e partida V0.56 preservadas')
    b.close()
