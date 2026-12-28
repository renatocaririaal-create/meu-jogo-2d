"""Simula períodos longos longe dos aventureiros e confirma os dados persistidos."""
import sys, json
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=393,height=760),has_touch=True)
    errors=[]
    page.on('pageerror',lambda e:(errors.append(str(e)),print(e,flush=True)))
    page.add_init_script("""if(!localStorage.elden11a)localStorage.elden11a=JSON.stringify({
        lv:24,xp:389,gold:238,hp:383,q:2,party:true,watch:{paid:true,marks:7,hunts:[19,7]}})""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    ev=page.evaluate
    old=ev("localStorage.elden11a")
    page.wait_for_function('last>0&&navigator.serviceWorker.controller')
    assert ev("scoutLevel(0)===7&&p.company.heroes.length===30")
    def tap(name):page.get_by_role("button",name=name,exact=True).tap()
    tap("Mochila");tap("Grupo");tap("Aventureiros")
    stamp=ev("p.company.clock")
    page.wait_for_timeout(300)
    assert ev("p.company.clock")==stamp
    tap("Diário da companhia");tap("Voltar");tap("Ranking da guilda");tap("Voltar");tap("Voltar")
    rows=ev("""()=>{
        const prev=Math.random,report=[];
        valeMove(10,550,367);
        for(let seed of [12,53,131,549]){
          Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
          p.company=newCompany();
          const c=p.company;
          for(let j=0;j<9000;j++)companyStep(.05);
          report.push(c.heroes.map(h=>[h.name,h.kills,h.breaks,h.visited.toString(2).split('1').length-1,h.cleared,h.trips]));
        }
        Math.random=prev;
        return report;
    }""")
    print(rows,flush=True)
    for row in rows:
        assert all(kills>2 and rests>0 and lands>1 for _,kills,rests,lands,_,_ in row)
        assert sum(r[4] for r in row)>0
    assert ev("p.gold===238&&p.xp===389&&p.q===2&&p.dead.length===0&&!p.ridge.wins")
    assert ev("""()=>{
      const c=p.company;
      const hunter=c.heroes[0];hunter.zone=6;hunter.hp=13;hunter.x=300;hunter.y=370;
      companyStep(.05);if(hunter.rest<=0)return false;
      for(let i=0;i<245;i++)companyStep(.05);
      if(hunter.rest>0||hunter.hp<=13)return false;
      c.stock=1;
      for(let i=0;i<2;i++){tradeCart();$("card").querySelector("button").click()}
      if(p.gold!==228||p.pots!==2||c.stock!==0)return false;
      advanceValeDay();advanceValeDay();companyStep(.01);
      return c.stock===6&&villageStage()===2;
    }""")
    tap("Mochila")
    snap=ev("save();JSON.stringify(p.company)")
    page.context.set_offline(True)
    # A companhia pode vencer outra luta logo no primeiro quadro.
    page.add_init_script("""{
      const raf=window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame=cb=>{
        if(cb.name==='draw'&&!window.restoredKills)
          window.restoredKills=p.company.heroes.map(h=>h.kills);
        return raf(cb);
      }
    }""")
    page.reload()
    page.wait_for_function("last>0&&p.company.clock>450")
    expected=[h["kills"] for h in json.loads(snap)["heroes"]]
    assert ev("window.restoredKills")==expected
    current=ev("p.company.heroes.map(h=>h.kills)")
    assert len(current)==len(expected) and all(a>=b for a,b in zip(current,expected))
    print("Vitórias na gravação, na leitura e após retomar",sum(expected),sum(ev("window.restoredKills")),sum(current))
    assert ev("localStorage.elden11a")==old and not errors,errors
    print("OK • autonomia, pausa, limites, progressão e recarga offline")
    b.close()
