"""Teste técnico. Perfil sintético ao lado da professora, sem deslocamento."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    b=w.chromium.launch(executable_path=sys.argv[2])
    c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
    a=c.new_page()
    errors=[]
    a.on("pageerror",lambda e:errors.append(str(e)))
    a.set_default_timeout(15000)
    a.add_init_script('if(!localStorage.elden59)localStorage.elden59=JSON.stringify({prologue:true,lv:5,hp:60,pots:1,gold:8,x:160,y:343,vale:{zone:1,letter:3},herb:2})')
    assert a.goto(sys.argv[1]).ok
    a.wait_for_function("last>0 && valeTarget()?.i===0")
    ev=a.evaluate
    def tap(name):
        a.get_by_role("button",name=name,exact=True).tap()
    def fail():
        ev("""window.original=Storage.prototype.setItem;
          Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};void 0""")
    def recover():
        ev("Storage.prototype.setItem=window.original;void 0")
    def teach():
        tap('Iara')
        tap('Aula de campo')
    def check(lesson,hp,stock,cash):
        expected=[lesson,hp,stock,cash]
        assert ev('[p.herb,p.hp,p.pots,p.gold]')==expected
        assert ev('((q)=>[q.herb,q.hp,q.pots,q.gold])(JSON.parse(localStorage.elden59))')==expected
    assert ev("""()=>{
        let count=0;
        for(const state of [0,1,2,3,null,'2']){
            for(const letter of [0,1,2,3]){
                if(state===2&&letter===3)continue;
                p.vale.letter=letter;
                p.herb=state;
                if(claimLesson()||p.herb!==state)return false;
                count++;
            }
        }
        p.vale.letter=3;
        p.herb=2;
        return count===23;
    }""")
    print('23 pedidos inválidos rejeitados')
    assert ev('max()===180&&potionPower()===50')
    teach()
    fail()
    tap('Concluir aula')
    assert ev('p.herb===2&&!hasHerbalLesson()')
    check(2,60,1,8)
    assert ev('$("toast").textContent.includes("Falha ao salvar")')
    print('Falha da aula revertida')
    recover()
    teach()
    ev("window.oldSubmit=$('card').querySelector('button');void 0")
    tap('Concluir aula')
    teach()
    ev("window.oldSubmit.onclick()")
    assert ev("!$('modal').hidden && $('card').textContent.includes('livro da turma')")
    assert a.get_by_role("button",name="Concluir aula",exact=True).count()==0
    tap("Voltar")
    check(3,60,1,8)
    assert ev('p.herb===3&&hasHerbalLesson()&&!claimLesson()&&potionPower()===65')
    print('Aula aprendida uma vez')
    fail()
    a.locator('#quickHeal').tap()
    check(3,60,1,8)
    assert ev('$("toast").textContent.includes("Poção devolvida")')
    recover()
    a.locator('#quickHeal').tap()
    assert ev('p.hp===125 && p.pots===0')
    print('Falha e nova tentativa de cura validadas')
    check(3,125,0,8)
    assert ev('potionPower()===50')
    def shop():
        ev("tradeFair(vendors.find(r=>r.vendor===1))")
        assert ev("['50 PV','65 PV'].every(v=>$('card').textContent.includes(v))")
    shop()
    fail()
    tap('Comprar poção • 8')
    check(3,125,0,8)
    recover()
    shop()
    tap('Comprar poção • 8')
    check(3,125,1,0)
    shop()
    tap('Comprar poção • 8')
    check(3,125,1,0)
    print('Botica • compra revertida, nova compra por 8, sem saldo recusada')
    a.reload()
    a.wait_for_function("last>0")
    check(3,125,1,0)
    assert ev("hasHerbalLesson() && !herbalReady()")
    print('Recarga preservou aula e estoque')
    assert not errors, errors
    b.close()
