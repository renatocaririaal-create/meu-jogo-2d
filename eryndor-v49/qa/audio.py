"""Verifica os buffers enviados ao Web Audio e o início do ataque com controles reais."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2])
    page=browser.new_page(viewport=dict(width=393,height=760),has_touch=True)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.add_init_script("""if(!localStorage.elden11)localStorage.elden11=JSON.stringify({lv:24,gold:238,xp:389});
    window.played=[];
    const start=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...args){
      const id=actionBank.indexOf(this.buffer);
      if(id>=0)played.push([id,args[0],performance.now()]);
      return start.apply(this,args);
    };
    addEventListener("pointerdown",()=>window.pressed=performance.now(),true)""")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    page.wait_for_function("last>0&&navigator.serviceWorker.controller")
    ev=page.evaluate
    def tap(s):page.get_by_role("button",name=s,exact=True).tap()
    tap("Espada")
    first=ev("played.map(([i,start,at])=>[i,start,at-pressed])")
    print("primeiro toque",first,flush=True)
    assert len(first)==1 and first[0][:2]==[6,0]
    page.wait_for_function("mixer.state==='running' && suites.temas && suites.efeitos")
    values=ev("""actionBank.map(b=>{
      const d=b.getChannelData(0), peak=d.reduce((a,v)=>Math.max(a,Math.abs(v)),0);
      return [b.duration,d.findIndex(v=>Math.abs(v)>peak*.1)/24,peak]
    })""")
    assert all(d<=.20 and ms<10 and peak<.25 for d,ms,peak in values)
    assert all(v[2]<.05 for v in values[:6])
    page.keyboard.down("w")
    page.wait_for_function("p.y<270")
    page.wait_for_timeout(300)
    n=ev("played.length")
    page.wait_for_timeout(600)
    assert ev("played.length")==n and n>1
    page.keyboard.up("w")
    print("colisão OK",flush=True)
    assert ev("""()=>{
      played.length=0;
      for(const x of [470,620,320]){
        p.y=350;walk=true;stride=0;
        for(let j=0;j<10;j++){p.x=x+j*5;footfall(p.x-5,p.y,.05)}
      }
      return new Set(played.map(a=>a[0])).size===6
    }""")
    assert ev("""()=>{
      played.length=0;cd=0;p.x=735;p.y=343;
      for(let e of enemies.slice(0,2)){e.x=764;e.y=p.y;e.hp=600}
      attack(false);attack(false);
      const ids=played.map(a=>a[0]).join();
      magic=0;attack(true);
      return ids==='6,7'&&played.length===2&&enemies[1].hp<600
    }""")
    print("pisos, ataque múltiplo, magia e intervalo OK",flush=True)
    tap("Mochila");tap("Ajustes");tap("Som");tap("Silenciar passos");tap("Voltar");tap("Voltar")
    ev("p.x=320;p.y=350;save()")
    page.context.set_offline(True)
    page.reload()
    page.wait_for_function("last>0")
    assert ev("p.quietSteps&&p.gold===238&&p.lv===24&&JSON.parse(localStorage.elden11).quietSteps===undefined")
    page.keyboard.down("s")
    page.wait_for_function("p.y>410")
    page.keyboard.up("s")
    assert ev("!played.length")
    tap("Espada")
    assert ev("played.length===1&&played[0][0]===6")
    assert not errors,errors
    print("OK • passos desligados, espada ativa e save anterior preservado")
    browser.close()
