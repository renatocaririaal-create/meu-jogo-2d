"""Verifica migração, duas ordens de exploração, habilidades e persistência."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2])
    for lv in [1,24]:
        page=browser.new_page(viewport=dict(width=393 if lv==1 else 1280,height=760),has_touch=True)
        errors=[]
        page.on("pageerror",lambda e:(print(e,flush=True),errors.append(str(e))))
        page.set_default_timeout(15000)
        if lv==24:
            page.add_init_script("if(!localStorage.elden06)localStorage.elden06=JSON.stringify({lv:24,hp:400,xp:182,gold:36,harbor:true})")
        page.goto(sys.argv[1])
        if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
        ev=page.evaluate
        def tap(s):
            page.get_by_role('button',name=s,exact=True).tap()
        page.wait_for_function("last>0&&forestReady&&navigator.serviceWorker.controller")
        old=ev('localStorage.elden06')
        ev("p.harbor=false;valeMove(4,550,330)")
        page.wait_for_function("valeLayer&&p.vale.zone===4")
        page.screenshot(path=f"/tmp/realm{lv}.png")
        tap("Guilda");tap("Paladino · 3º golpe cura 12%")
        assert ev('p.bruma.style===3&&!p.harbor')
        assert ev('p.lv')==lv
        if lv==24:assert ev('grantXP(15,1)===0&&p.xp===182&&p.gold===36')
        for i in ([0,1,2] if lv==1 else [1,0,2]):
            if i==2:
                ev('p.x=550;p.y=670')
                tap("Câmara")
                page.wait_for_function("p.vale.zone===5&&valeLayer")
            ev('''i=>{let e=valeFoes.find(a=>a.i===i);p.x=e.x-23;p.y=e.y;}''',i)
            page.wait_for_function("valeFoes.some(e=>e.wind>0)")
            assert ev('''i=>{
              let e=valeFoes.find(a=>a.i===i);
              chain=0;
              for(let j=0;j<60 && e.hp>0;j++){
                t+=.4;cd=0;attack(false);
                if(j===2&&(!strike.crit||chain!==3))return false;
              }
              return !!(p.bruma.wins&(1<<i))
            }''',i)
        assert ev('p.bruma.wins===7&&p.bruma.spare.tier===2')
        ev("valeMove(4,550,315)")
        tap("Guilda");tap("Sol · +5 de dano")
        tap("Mochila");tap("Herói");tap("Selos de Bruma")
        page.get_by_text("Equipar reserva",exact=False).tap()
        assert ev('p.bruma.seal.tier===2')
        page.context.set_offline(True)
        page.reload()
        page.wait_for_function("last>0&&valeLayer")
        assert ev('!valeFoes.length&&p.bruma.oath===2&&p.bruma.wins===7&&p.bruma.seal.tier===2')
        assert ev("""()=>{valeMove(5,96);const xp=p.xp;const e=valeFoes[0];p.x=e.x;p.y=e.y;e.hp=1;cd=0;attack(false);spawnBruma();if(valeFoes.length||p.xp===xp||p.bruma.seal.tier!==2)return false;advanceValeDay();spawnBruma();return valeFoes.length===1&&valeFoes[0].echo}""")
        assert ev('localStorage.elden06')==old
        assert not errors,errors
        print("OK",lv,flush=True)
        page.close()
    browser.close()
