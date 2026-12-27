"""Patrulha autônoma, salvamento, três marcos e entrega única."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2])
    for lv in [1,24]:
        page=browser.new_page(viewport=dict(width=393 if lv==1 else 1140,height=760),has_touch=True)
        page.set_default_timeout(18000)
        # Fixar as decisões da patrulha para comparar os mesmos dois caçadores.
        page.add_init_script("let patrolSeed=51;Math.random=()=>((patrolSeed=Math.imul(1664525,patrolSeed)+1013904223)>>>0)/4294967296")
        errors=[]
        page.on('pageerror',lambda err:(print(err,flush=True),errors.append(str(err))))
        if lv==24:page.add_init_script("if(!localStorage.elden08)localStorage.elden08=JSON.stringify({lv:24,gold:121,hp:560,bruma:{wins:7}})")
        ev=page.evaluate
        page.goto(sys.argv[1])
        if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
        page.wait_for_function('last>0&&forestReady&&navigator.serviceWorker.controller')
        old=ev("localStorage.elden08")
        def tap(name):page.get_by_role('button',name=name,exact=True).tap()
        ev('valeMove(6,550,445)')
        page.wait_for_function('p.vale.zone===6&&valeLayer')
        page.screenshot(path=f'/tmp/patrol{lv}.png')
        before=ev("max()")
        assert ev("""()=>{
          const xp=p.xp;
          for(let j=0;j<400;j++){t+=.04;watchStep(.04,0,0)}
          return p.watch.hunts.slice(0,2).every(n=>n>0)&&p.xp===xp
        }"""),ev('p.watch')
        for i,name in enumerate(['Cascata','Santuário','Torre caída','Fogueira']):
            ev('i=>{p.x=landmarks[i].x+34;p.y=landmarks[i].y+16}',i)
            page.wait_for_function('i=>watchNear()===i',arg=i)
            if lv==1:page.screenshot(path=f'/tmp/site{i}.png')
            tap(name)
            tap('Acender pedra' if i<3 else 'Receber bênção')
        assert ev('max()')==before+15
        page.context.set_offline(True);page.reload()
        page.wait_for_function('last>0&&valeLayer')
        tap('Fogueira')
        assert 'Receber bênção' not in page.locator('#card').inner_text()
        tap('Voltar')
        assert ev('max()')==before+15 and ev("localStorage.elden08")==old
        assert ev('p.watch.marks===7&&p.watch.paid&&p.watch.hunts.slice(0,2).every(n=>n>0)')
        assert ev("""()=>{
          const w=valeFoes.find(e=>e.hp>0)||valeFoes[0];w.hp=w.life;p.x=w.x+23;p.y=w.y;
          for(let j=0;j<12&&w.hp>0;j++){cd=0;t+=.4;attack(false)}
          return w.hp===0&&p.xp>0
        }""")
        assert not errors,errors
        print('OK',lv,flush=True)
        page.close()
    browser.close()
