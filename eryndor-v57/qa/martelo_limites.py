"""Verificação técnica, sem mudar coordenadas. Use servidor local e perfil descartável."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    b=w.chromium.launch(executable_path=sys.argv[2])
    c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
    a=c.new_page()
    errors=[]
    a.on("pageerror",lambda e:errors.append(str(e)))
    a.set_default_timeout(15000)
    a.add_init_script('if(!localStorage.elden57)localStorage.elden57=JSON.stringify({prologue:true,q:4,caveQuest:3,hammer:1,gold:123})')
    assert a.goto(sys.argv[1]).ok
    a.wait_for_function("last>0")
    ev=a.evaluate
    def tap(name):
        a.get_by_role("button",name=name,exact=True).tap()
    assert ev("""()=>{
        const initial=[p.caveQuest,p.hammer];
        let count=0;
        for(const q of [0,1,2,3]){
          for(const h of [0,1,2,3,"1",null]){
            p.caveQuest=q;
            p.hammer=h;
            resetCaveEnemies();
            if(caveEnemies.some(e=>e.hammer)!==(q===3 && !h))return false;
            if(hasRivet()!==(q===3 && h===2))return false;
            if(q===3 && h===1)continue;
            if(claimHammer() || p.hammer!==h)return false;
            count++;
          }
        }
        [p.caveQuest,p.hammer]=initial;
        return count===23;
    }""")
    print("23 pedidos indevidos bloqueados")
    ev("hammerTalk()")
    ev("""window.original=Storage.prototype.setItem;
        Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};void 0""")
    tap("Entregar martelo")
    assert ev('p.hammer===1 && !hasRivet() && JSON.parse(localStorage.elden57).hammer===1')
    assert ev('$("modal").hidden && $("toast").textContent.includes("Falha ao salvar")')
    print("Falha de gravação reverte entrega")
    ev('Storage.prototype.setItem=window.original;hammerTalk();window.stale=$("card").querySelector("button");void 0')
    tap("Entregar martelo")
    assert ev('hasRivet() && claimHammer()===false && p.gold===123')
    assert ev('JSON.parse(localStorage.elden57).hammer===2')
    ev("window.stale.onclick()")
    assert ev('$("card").textContent.includes("A terceira pancada") && !$("modal").hidden')
    tap("Voltar")
    a.reload()
    a.wait_for_function("last>0")
    assert ev('hasRivet() && p.gold===123')
    ev("hammerTalk()")
    assert a.get_by_role("button", name="Entregar martelo").count()==0
    assert not errors, errors
    print("Entrega única")
    b.close()
