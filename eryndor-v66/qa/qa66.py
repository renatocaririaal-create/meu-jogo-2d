"""Perfil sintético com pinha. Nenhuma coordenada inserida ou teletransporte."""
import sys
from playwright.sync_api import sync_playwright
url,v=sys.argv[1:3]
old="elden64" if v=="65" else "elden65"
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium')
 c=b.new_context(viewport=dict(width=350,height=660),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(25000)
 a.add_init_script("if(!localStorage."+old+")localStorage."+old+"=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,watch:{resin:2},gold:56,party:true,time:9})")
 assert a.goto(url).ok
 ev=a.evaluate
 previous=ev('localStorage.'+old)
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap(timeout=6000)
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def shot(name):
    print(name,ev('[p.x,p.y,p.gold,p.blade,p.armor,p.temper66]'))
    a.screenshot(path='/tmp/qa'+name+v+'.jpg',quality=86)
 def menu():
    tap('Forjar');tap('A têmpera da mata')
 try:
    move("a","p.x<=165");move("w","p.y<=281")
    tap("Entrar • Forja");move("w","p.y<=321")
    tap("Forjar");shot("inicio")
    tap("Sabre de Elden • 25");tap("Forjar");tap("Colete de couro • 20")
    assert ev("p.gold===11&&p.blade===1&&p.armor===1")
    tap("Forjar");tap("Lâmina solar • 80");tap("Forjar")
    assert ev("p.gold===11&&p.maxBlade===1&&p.maxArmor===1")
    shot("compras")
    if v!="65":
        tap('A têmpera da mata');tap('Depois do choque')
        ev("""()=>{ const write=Storage.prototype.setItem;
          Storage.prototype.setItem=function(k,val){
            if(k==='elden66'&&JSON.parse(val).temper66===2&&!window.denied){
              window.denied=true;throw new DOMException('Cheio','QuotaExceededError')
            }
            return write.call(this,k,val)
          }
        }""")
        tap('Aparo');wait("window.denied")
        assert ev("p.temper66===0&&p.gold===11&&resinWon()&&!JSON.parse(localStorage.elden66).temper66")
        shot("quota")
        menu();tap('Depois do choque');tap('Aparo')
        assert ev("p.temper66===2&&p.gold===11&&resinWon()")
        menu();shot("aparo")
        assert a.get_by_role('button',name='Avanço',exact=True).count()==0
        tap('Voltar')
    tap("Voltar")
    c.set_offline(True)
    assert a.reload().from_service_worker
    wait("last>0&&!room&&door?.id===1")
    assert ev("p.gold===11&&p.blade===1&&p.armor===1&&resinWon()")
    if v!="65":
        assert ev("p.temper66===2")
        tap("Entrar • Forja");move("w","p.y<=321")
        menu()
        assert 'Aparo' in a.locator('#card').inner_text()
        assert a.locator('#card button').all_inner_texts()==['Voltar']
        tap('Voltar');tap('Voltar')
        move('s','p.y>=392');tap('Sair')
        assert ev("!room&&p.temper66===2&&p.gold===11&&resinWon()")
        print('Revisita offline sem repetir prêmio')
    assert previous==ev('localStorage.'+old)
    # Medida isolada do contra-ataque, só depois da caminhada.
    damage,window=ev("()=>{blockNow();return [incoming(10),counterEnd-t]}")
    print(damage,window)
    assert damage==0 and abs(window-(1.5 if v=='65' else 2.1))<.00001
    assert not errors,errors
    print("OK")
 except:
    shot("falha");print(ev("document.body.innerText")[:550]);raise
 finally:b.close()
