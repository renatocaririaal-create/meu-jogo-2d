"""Mira, combo, defesa, projéteis e migração da V0.7."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2])
    page=browser.new_page(viewport=dict(width=393,height=760),has_touch=True)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.add_init_script("localStorage.elden07=JSON.stringify({lv:24,xp:512,bruma:{wins:7,oath:2}})")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    page.wait_for_function('last>0')
    ev=page.evaluate
    assert ev("p.lv===24&&p.xp===512&&p.bruma.wins===7&&save()&&JSON.parse(localStorage.elden20).lv===24")
    ev("""()=>{
      p.x=772;p.y=343;p.dead=[2,3];p.bruma.oath=0;
      Object.assign(enemies[0],{x:742,y:343,hp:800,life:800,cd:20});
      Object.assign(enemies[1],{x:814,y:343,hp:800,life:800,cd:20});
      window.requestAnimationFrame=()=>{};
    }""")
    page.wait_for_timeout(300)
    for j in range(3):
        ev("""()=>{
          enemies[0].x=742;enemies[1].x=814;
          t+=.4;cd=0;attack(false);t+=.1;draw(last);
        }""")
        assert ev('!fx.length&&enemies[1].hp===800&&swing.kind')==j
        page.screenshot(path=f'/tmp/blade{j}.png')
    assert ev("strike.crit&&chain===3&&enemies[0].hp<800")
    assert ev("""()=>{
      let [a,b]=enemies; a.cd=b.cd=0; p.hp=100;
      updateEnemies(.01);
      if(!a.warn||!b.warn)return false;
      p.y+=80;for(let i=0;i<20;i++)updateEnemies(.05);
      if(p.hp!==100)return false;
      p.y-=80;a.cd=b.cd=0;updateEnemies(.01);
      for(let i=0;i<20;i++)updateEnemies(.05);
      return p.hp<100&&JSON.parse(localStorage.elden07).bruma.oath===2;
    }""")
    assert not errors,errors
    print("OK • direção, combo, salto e disparo")
    browser.close()
