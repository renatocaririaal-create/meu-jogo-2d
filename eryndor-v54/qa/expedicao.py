"""Telas, confiança, viagem, combate, partilha, falha de gravação e progressão."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2])
    page=browser.new_page(viewport=dict(width=393,height=760),has_touch=True)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.set_default_timeout(15000)
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    page.wait_for_function("last>0&&navigator.serviceWorker.controller")
    ev=page.evaluate
    def tap(name):page.get_by_role('button',name=name,exact=True).tap()
    tap("Mochila");tap("Grupo");tap("Minha guilda");tap("Aurora de Elden");tap("Convidar")
    tap("Nara · Golpe duplo · 0/1")
    assert "melhor" in page.locator("#card").inner_text() and ev("!squad().length")
    tap("Voltar");tap("Kael · Escudo · Aceita");tap("Convidar");tap("Téo · Cura · Aceita")
    tap("Proteger");tap("Contratos");tap("Ronda")
    assert ev("p.expedition.order===2&&squad().length===2&&rank()==='F'")
    page.keyboard.press("Escape")
    assert ev("""()=>{
      const c=p.company;
      for(const h of squad())h.rest=0;
      for(let i=0;i<750;i++)companyStep(.05);
      return squad().every(h=>h.zone===0&&dist(h,p)<80&&!c.leagues.some(g=>g.members.includes(h.i)));
    }"""),ev('squad().map(h=>[h.zone,h.x,h.y,h.plan])')
    assert ev("""()=>{
      const c=p.company,e=p.expedition,[k,a]=squad();
      for(const h of [k,a])Object.assign(h,{x:p.x,y:p.y,hp:100,energy:100,rest:0,skillWait:0});
      const w=c.beasts[12];Object.assign(w,{x:p.x+28,y:p.y,hp:200,assist:null,wait:1,warn:0});
      p.hp=50;e.order=0;squadStep(a,.05);
      if(p.hp!==59||a.target!==-1)return false;
      e.order=2;squadStep(k,.05);
      if(!(k.shield>c.clock))return false;
      w.mark={x:p.x,y:p.y};w.warn=.01;roamingBeast(w,.05);
      if(p.hp!==53)return false;
      e.order=1;const hp=w.hp;k.wait=0;squadStep(k,.05);
      if(w.hp>=hp)return false;
      beastDamage(w,1e5,k);
      if(e.job.count!==0)return false;
      for(const id of [12,13]){
        const b=c.beasts[id];Object.assign(b,{x:p.x+11,y:p.y,hp:1,assist:null});
        cd=0;attack(false);beastDamage(b,10,null);
      }
      return e.job.count===2&&p.xp===8&&k.fieldXP===6&&a.fieldXP===6;
    }"""),ev('[p.hp,p.xp,p.expedition,squad().map(h=>h.fieldXP)]')
    assert ev("""()=>{
      const write=Storage.prototype.setItem;save();
      const before=localStorage.elden54;
      Storage.prototype.setItem=()=>{throw Error("quota")};
      contractsPanel();$("card").querySelector("button").click();Storage.prototype.setItem=write;
      return localStorage.elden54===before&&p.expedition.job.count===2&&p.gold===0;
    }""")
    assert ev("""()=>{
      const old=p.expedition.job;
      for(const h of squad())h.x=p.x+220;
      contractsPanel();
      const btn=$("card").querySelector("button");btn.click();btn.click();claimHunt(old);
      return p.gold===4&&p.expedition.completed===1&&squad().every(h=>h.purse===4&&h.fieldXP===14);
    }""")
    assert ev("""()=>{
      const [k,a]=squad();dismissHunter(a);
      const n=p.company.heroes[1];n.life.trust=1;inviteHunter(n);
      Object.assign(n,{zone:0,x:p.x,y:p.y,hp:100,energy:100,rest:0,wait:0,skillWait:0});
      const w=p.company.beasts[12];Object.assign(w,{x:p.x+12,y:p.y,hp:500});
      squadStep(n,.05);
      if(w.hp!==500-2*(9+scoutLevel(1)*2+p.lv*1.5))return false;
      const e=p.expedition;
      if(qualifies(w,1)||qualifies(w,2))return false;
      for(const id of [1,2]){
        const zone=id===1?6:9,b=p.company.beasts[id===1?0:10];
        valeMove(zone,b.x,b.y);e.job={id,count:0};
        for(let i=0;i<huntsBoard[id].goal;i++){
          b.hp=1;b.assist=p.company.clock;beastDamage(b,20,null);
        }
        claimHunt(e.job);
      }
      if(e.completed!==3||e.merit!==16||rank()!=="D")return false;
      const ranks=meritSteps.map(m=>{e.merit=m;return rank()});
      return ranks.join("")==="FEDCBAS"&&save();
    }""")
    page.context.set_offline(True);page.reload();page.wait_for_function("last>0")
    tap("Mochila");tap("Grupo");tap("Minha guilda")
    assert "Rank S" in page.locator("#card").inner_text() and ev("squad().length===2&&p.expedition.completed===3")
    assert not errors,errors
    print("OK • recrutamento, ordens, três habilidades, três contratos, divisão única, ranks e recarga")
    browser.close()
