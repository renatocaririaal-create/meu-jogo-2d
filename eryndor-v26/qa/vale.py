"""Duas campanhas independentes, save anterior, recompensas e volta offline."""
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    for route in [1,2]:
        page=b.new_page(viewport=dict(width=393 if route==1 else 852,height=740 if route==1 else 393),has_touch=True)
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
        page.add_init_script("""if(!localStorage.elden26)localStorage.elden26=JSON.stringify({
          lv:24,xp:8,hp:560,gold:100,items:{Runa:1},vocation:'Guardião',q:4,profile:{name:'Luz'}})""")
        page.goto(sys.argv[1])
        if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
        ev=page.evaluate
        def tap(name):
            page.get_by_role('button',name=name,exact=True).tap()
        def pos(x,y=343):
            ev('([x,y])=>{p.x=x;p.y=y;valeStep(0,0,0)}',[x,y])
        def talk(i):
            pos(ev('resident('+str(i)+').x'),323)
            page.locator('#use').tap()
        def frame():
            ev('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))')
        page.wait_for_function('last>0 && navigator.serviceWorker.controller')
        ev('valeMove(1,112)')
        frame()
        assert ev('p.vale.zone===1')
        page.screenshot(path='/tmp/vale'+str(route)+'.png')
        talk(0);tap('Levar a carta')
        talk(1);tap('Receber resposta')
        talk(0);tap('Entregar resposta')
        assert ev('p.gold===145 && resident(0).job==="Curandeira"')
        talk(0);tap('Descansar')
        assert ev('p.vale.days===1 && dark()===0')
        for x in [520,1470]:
            pos(x);page.locator('#use').tap();frame()
            assert ev('valeFoes.length===2')
            for target in [315,690]:
                pos(target-32)
                if target==690:
                    frame()
                    page.screenshot(path='/tmp/vault'+str(x)+'.png')
                page.keyboard.down(' ')
                try:
                    page.wait_for_function('!valeFoes.some(e=>e.x>'+str(target-100)+' && e.x<'+str(target+100)+')')
                finally:
                    page.keyboard.up(' ')
            assert ev('valeFoes.length===0')
            pos(90);page.locator('#use').tap();frame()
            page.locator('#use').tap();frame()
            assert ev('valeFoes.length===0')
            pos(90);page.locator('#use').tap()
        assert ev('p.vale.victories===15 && p.vale.ring && p.vale.sun && talentPoints()===4')
        talk(3);tap('Nascentes • Sentinela' if route==1 else 'Forja • Oráculo')
        page.locator('#task').tap();tap('Talentos e relíquias')
        for skill in ['Fio vivo','Corte duplo','Faísca','Trovão']:
            tap('Aprender '+skill)
        page.screenshot(path='/tmp/talents'+str(route)+'.png')
        assert ev('talentPoints()===0 && !!secretPath()')
        damage=ev('dmg()')
        tap('Remover Sol de Aster')
        assert ev('dmg()')==damage-12
        tap('Equipar Sol de Aster')
        tap('Voltar');tap('Voltar')
        for hour in [10,13,16,22]:
            ev('h=>{p.time=h;p.vale.days=0}',hour);frame()
            print(route,hour,ev('weatherName()'),flush=True)
        ev('save()')
        page.context.set_offline(True)
        assert page.reload().from_service_worker
        page.wait_for_function('last>0')
        assert ev('p.vale.zone===1 && p.vale.route==='+str(route)+' && !!secretPath() && p.vocation==="Guardião" && p.items.Runa===1 && p.profile.name==="Luz"')
        ev('valeMove(0,320,355)');frame()
        assert ev('!p.vale.zone && p.x===320 && p.gold===145')
        assert not errors,errors
        print('OK',ev('secretPath()'),flush=True)
        page.close()
    b.close()
