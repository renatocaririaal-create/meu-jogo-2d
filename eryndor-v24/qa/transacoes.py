"""Cenários isolados em perfil descartável, incluindo cliques obsoletos."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else None)
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    result = page.evaluate("""() => {
      const click = label => {
        const button = [...$("card").querySelectorAll("button")].find(b=>b.textContent.includes(label));
        if (!button) throw Error(label);
        button.click();
        button.click();
      };
      Object.assign(p,{q:4,job:2,count:3,mail:2,caveQuest:2,gold:100,pots:1,
        items:{"Núcleo de cristal":1}});
      room=rooms[0]; guild(); p.count=2; click("Receber 45");
      const patrol=[p.gold,p.job];
      p.count=3; room=null; chapter(); delete p.items["Núcleo de cristal"];
      click("Receber 120");
      const mine=[p.gold,p.caveQuest,quantity("Runa do eco")];
      p.items["Núcleo de cristal"]=1;
      save();
      const old=localStorage.elden24, write=Storage.prototype.setItem;
      Storage.prototype.setItem=()=>{throw Error("quota")};
      room=rooms[1]; service(); click("Sabre");
      room=rooms[4]; service(); click("Poção");
      room=rooms[0]; guild(); click("Receber 35");
      if(p.job===2){guild();click("Receber 45")}
      room=null;
      if(p.caveQuest===2){chapter();click("Receber 120")}
      const failed=[p.gold,p.pots,p.blade,p.maxBlade,p.mail,p.job,p.caveQuest,
        quantity("Runa do eco"),saved,old===localStorage.elden24];
      Storage.prototype.setItem=write;
      return {patrol,mine,failed};
    }""")
    print(result)
    assert result == dict(patrol=[100,2],mine=[100,2,0],
        failed=[100,1,0,0,2,2,2,0,False,True])
    page.evaluate("""() => {
      const twice = label => {
        const button=[...$("card").querySelectorAll("button")].find(b=>b.textContent.includes(label));
        button.click(); button.click();
      };
      room=rooms[0]; guild(); twice("Receber 45"); guild(); twice("Receber 35");
      room=rooms[1]; service(); twice("Sabre");
      room=rooms[4]; service(); twice("Poção");
      room=null; chapter(); twice("Receber 120");
    }""")
    page.reload()
    assert page.evaluate("[p.gold,p.pots,p.blade,p.maxBlade,p.mail,p.job,p.caveQuest,quantity('Runa do eco')]")==[267,2,1,1,3,3,3,1]
    page.evaluate("guild()")
    assert "Receber" not in page.locator("#card").inner_text()
    page.evaluate("chapter()")
    assert "Receber" not in page.locator("#card").inner_text()
    assert not errors, errors
    print("OK • 100 + 45 + 35 − 25 − 8 + 120 = 267, uma runa após recarga")
    browser.close()
