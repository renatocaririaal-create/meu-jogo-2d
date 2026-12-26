import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=852,height=393),has_touch=True)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    ev=page.evaluate
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    page.wait_for_function("last>0&&forestReady")
    def check(label,s):
        assert ev('()=>{'+s+'}'),label
        print(label,"OK",flush=True)
    check("matilha e flanco",'''valeMove(6,345,410);scouts=[];
      const a=valeFoes[0],b=valeFoes[2];const before=dist(b,p);watchStep(.05,0,0);
      return a.prey===-1&&b.prey===-1&&dist(b,p)<before&&b.x>295''')
    check("incidente, guarda e aventureira",'''const saveRandom=Math.random;Math.random=()=>.2;
      valeMove(7,550,310);Math.random=saveRandom;const y=guardPoint().y;
      if(!incident.fight||valeFoes.length!==1)return false;
      for(let j=0;j<400;j++){t+=.05;roadLife(.05)}return !valeFoes.length&&y!==guardPoint().y''')
    check("caravana",'''const saveRandom=Math.random;Math.random=()=>.9;roadEvent();Math.random=saveRandom;
      const x=incident.x;roadLife(.1);return !incident.fight&&incident.x!==x''')
    check("trabalho e formação da dupla",'''valeMove(8,550,330);p.time=10;villageStep(.05);
      if(workers.some(h=>h.asleep))return false;ridgeRaid();villageStep(.05);
      return workers[2].group&&workers[3].group''')
    check("rio e ponte",'''p.x=832;p.y=400;ridgeStep(.04,20,0);if(p.x>=842)return false;
      p.y=510;for(let i=0;i<34;i++)ridgeStep(.04,4,0);return p.x>946''')
    check("música e regiões",'''let regions=new Set();
      for(let i=0;i<=10;i++){p.vale.zone=i;regions.add(regionScore())}
      p.vale.zone=0;for(let k of ['inCave','coast','harbor']){p[k]=true;regions.add(regionScore());p[k]=false}
      p.vale.zone=8;p.x=1218;p.y=700;regions.add(regionScore());return regions.size===15''')
    check("itens visíveis e animação ambiental",'''valeMove(8,550,380);let snap=()=>{draw(last);return C.toDataURL()};
      let a=snap();p.blade=2;p.armor=2;let b=snap();t+=1;let c=snap();return a!==b&&b!==c''')
    check("limite e revenda",'''p.ridge.fish=1;let gold=p.gold;for(let i=0;i<2;i++){tradeCart();$("card").querySelectorAll("button")[1].click()}return p.gold===gold+5&&p.ridge.fish===0''')
    assert not errors,errors
    b.close()
