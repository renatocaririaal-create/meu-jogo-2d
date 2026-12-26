"""Cenários isolados para XP, classe e recusa da gravação."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=393,height=852),has_touch=True)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    page.wait_for_function('last>0')
    page.screenshot(path='/tmp/eld6.png')
    page.locator('#task').tap()
    page.screenshot(path='/tmp/diario.png')
    page.get_by_text('Voltar',exact=True).tap()
    steps=page.evaluate("""()=>{
        const levels=[];
        for(let i=1;i<=7;i++){
          collectLoot(enemies[0]);
          if(i>=6)levels.push([p.lv,p.xp,nextLevel()]);
        }
        levels.push([collectLoot(enemies[0]).xp]);
        Object.assign(p,{q:4,caveQuest:3,beacon:true,tide:3,hunt:3});
        const write=Storage.prototype.setItem;
        chooseClass();
        Storage.prototype.setItem=()=>{throw Error("quota")};
        $("card").querySelectorAll("button")[1].click();
        levels.push([p.vocation,saved]);
        Storage.prototype.setItem=write;
        chooseClass();
        const btn=$("card").querySelectorAll("button")[1];
        btn.click();btn.click();
        return levels;
    }""")
    print(steps)
    assert steps==[[1,90,100],[2,5,145],[11],["",False]]
    page.reload()
    assert page.evaluate("p.vocation==='Arcanista' && spellDamage()===50 && p.lv===2 && p.xp===16")
    assert not errors,errors
    print("OK • Arcanista, falha de gravação e XP")
    b.close()
