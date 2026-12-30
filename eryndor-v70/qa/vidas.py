"""Quatro partidas de três dias, migração, combate compartilhado e memória offline."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=393,height=760),has_touch=True)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.add_init_script("""if(!localStorage.elden12)localStorage.elden12=JSON.stringify({
        lv:24,xp:389,gold:2388,hp:383,q:2,party:true,watch:{paid:true,marks:7,hunts:[19,7]}})""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    ev=page.evaluate
    page.wait_for_function('last>0&&navigator.serviceWorker.controller')
    old=ev("localStorage.elden12")
    rows=ev("""()=>{
      const prev=Math.random,report=[];
      valeMove(10,550,367);
      for(let seed of [12,53,131,549]){
        Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
        p.company=newCompany();p.vale.days=0;p.time=9;
        const c=p.company;
        for(let j=0;j<21600;j++){
          companyStep(.05);
          p.time+=.05/15;
          if(p.time>=24){p.time-=24;p.vale.days++}
        }
        report.push(c.heroes.map(h=>[h.name,h.kills,h.life.meals,h.life.washes,h.life.sleepCount,
          h.life.visits,h.life.patrols,h.life.ambition,h.visited,h.life.ties.filter(v=>v>=3).length]));
      }
      Math.random=prev;
      return report;
    }""")
    for group in rows:print(group,flush=True)
    for group in rows:
        for name,kills,meals,washes,sleeps,visits,trips,goal,lands,friends in group:
            assert min(kills,meals,washes,sleeps,visits,trips)>0 and lands==977,name
        assert sum(row[-1] for row in group)>0
    assert ev('p.gold===2388&&p.xp===389&&p.q===2&&p.dead.length===0')
    assert ev("""()=>{
      valeMove(6,350,456);p.company=newCompany();watchSpawn();
      const c=p.company,h=c.heroes[0],w=c.beasts[0],l=innerLife(h);
      h.x=380;h.y=465;h.hp=35;h.target=0;w.hp=1;
      attack(true);
      const xp=p.xp;beastDamage(w,200,null);
      if(xp!==p.xp||l.trust!==1||!l.rescue.includes("salvou"))return false;
      l.ration=0; l.food=2;
      if(lifeRoute(h,FED).join()!=="abrigo,preparar,comer")return false;
      l.ration=1;
      if(lifeRoute(h,FED).join()!=="comer")return false;
      h.hp=100;companyStep(.05);
      return l.actions[0]==="comer"&&save();
    }""")
    def tap(name):page.get_by_role("button",name=name,exact=True).tap()
    page.context.set_offline(True)
    page.reload()
    page.wait_for_function("last>0")
    tap("Mochila");tap("Grupo");tap("Aventureiros");tap("Histórias de viagem");tap("Téo")
    assert "Você me salvou" in page.locator("#card").inner_text()
    assert ev("localStorage.elden12")==old and not errors,errors
    print("OK • três dias, objetivos, confiança, provisões e memórias offline")
    b.close()
