"""Recrutamento, invasões, ocupação, defesa e salvamento no navegador."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2])
    page=browser.new_page(viewport=dict(width=393,height=755),has_touch=True)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    page.wait_for_function("last>0&&navigator.serviceWorker.controller")
    ev=page.evaluate
    result=ev("""()=>{
      const rnd=Math.random;let seed=18;
      Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
      valeMove(10,550,367);
      const c=p.company=newCompany(),start=performance.now();
      for(let i=0;i<21600;i++){
        companyStep(.05);p.time+=.05/15;
        if(p.time>=24){p.time-=24;p.vale.days++}
      }
      Math.random=rnd;
      const ids=c.leagues.flatMap(g=>g.members);
      return [c.leagues.map(g=>[g.members.length,g.points,g.rival,g.defense]),
        ids.length===new Set(ids).size&&c.leagues.every(g=>g.members.every(i=>c.heroes[i].league===g.id)),
        c.fronts.map(f=>[f.attacks,f.wins,f.losses]),c.beasts.length,JSON.stringify(p).length,
        (performance.now()-start)/21600];
    }""")
    print(result,flush=True)
    groups,unique,fronts,n,size,ms=result
    assert len(groups)==5 and unique and all(2<=g[0]<=6 and g[1]>0 and g[2]!=i for i,g in enumerate(groups))
    assert n==44 and all(a>=2 and wins>0 for a,wins,losses in fronts)
    assert ev("""()=>{
      const c=p.company=newCompany(),f=c.fronts[0];
      f.delay=0;f.force=[25,100];frontierStep(c,.05);
      if(f.control!==1)return false;
      for(let i=0;i<350&&f.siege;i++){
        for(const id of f.siege.ids)roamingBeast(c.beasts[id],.05);
        frontierStep(c,.05);
      }
      if(f.losses!==1||f.occupation<=0)return false;
      for(let j=0;j<910;j++)frontierStep(c,.05);
      if(f.control!==-1)return false;
      f.delay=0;f.force=[100,0];frontierStep(c,.05);
      if(f.control!==0)return false;
      council(c);
      const h=c.heroes[c.leagues[0].members[0]],g=c.leagues[0],score=g.points;
      for(const id of f.siege.ids){
        beastDamage(c.beasts[id],1e6,h);beastDamage(c.beasts[id],1e6,h);
      }
      frontierStep(c,.05);
      return g.points===score+12&&f.wins===1&&f.losses===1&&save();
    }""")
    def tap(name):page.get_by_role("button",name=name,exact=True).tap()
    tap("Mochila");tap("Grupo");tap("Aventureiros");tap("Guildas");tap("Fronteiras")
    assert 'Quedas 1' in page.locator("#card").inner_text()
    snap=ev('JSON.stringify(p.company.leagues)')
    page.context.set_offline(True);page.reload();page.wait_for_function('last>0')
    assert ev('JSON.stringify(p.company.leagues)')==snap
    assert ev('p.company.fronts[0].wins===1&&p.company.heroes.length===30')
    assert not errors,errors
    print("OK • ofensivas, ocupação, defesa, pontuação única e persistência")
    browser.close()
