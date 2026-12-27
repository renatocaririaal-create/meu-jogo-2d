"""Reproduz a passagem entre a guilda e a loja com quatro integrantes."""
import json, sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 a=b.new_page(viewport=dict(width=393,height=665),is_mobile=True,has_touch=True)
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(18000)
 assert a.goto(sys.argv[1],timeout=45000).ok
 ev=a.evaluate
 a.get_by_text("Pular abertura",exact=True).tap()
 a.wait_for_function("last>0 && navigator.serviceWorker.controller")
 initial=ev("""()=>{
   const data=JSON.parse(JSON.stringify(p));
   Object.assign(data,{lv:25,party:true,q:4,pots:15});
   data.expedition.name="Aurora de Elden";
   data.expedition.ids=["Kael","Ravi"].map((name,j)=>{
     const h=data.company.heroes.find(h=>h.name===name);
     Object.assign(h,{zone:0,x:320+(j?-40:40),y:375,rest:0});
     return h.i;
   });
   localStorage.removeItem('elden48');
   return JSON.stringify(data)
 }""")
 a.add_init_script("if(!sessionStorage.prep){sessionStorage.prep=1;localStorage.removeItem('elden48');localStorage.elden47="+json.dumps(initial)+"}")
 a.reload()
 print(ev("[p.party,p.expedition.ids,p.x,p.y]"),errors)
 a.wait_for_function("last>0&&p.party&&squad().length===2")
 ev("""()=>{window.blocked=0;window.framesSeen=0;
 function check(){framesSeen++;if([ally,...squad()].some(h=>!free(h.x,h.y)))blocked++;requestAnimationFrame(check)}check()}""")
 for i,(key,until) in enumerate([('d','p.x>=442'),('w','p.y<=273'),('a','p.x<=429'),('d','p.x>=483'),('s','p.y>=307'),('a','p.x<=434'),('d','p.x>=475')]):
    a.keyboard.down(key)
    try:a.wait_for_function(until)
    finally:a.keyboard.up(key)
    a.wait_for_timeout(620)
    print(i,ev("[blocked,framesSeen,...[p,ally,...squad()].map(h=>[Math.round(h.x),Math.round(h.y)])]"))
    if i in (2,3,6):a.screenshot(path=f"/tmp/{'base' if len(sys.argv)>3 else 'party'}{i}.png")
 if len(sys.argv)>3:sys.exit()
 assert ev("[ally,...squad()].every(h=>dist(h,p)<100)")
 assert "Ada" in a.locator("#use").inner_text()
 assert ev("blocked===0&&framesSeen>20")
 assert ev("localStorage.elden47") == initial
 assert ev("JSON.parse(localStorage.elden48).lv===25")
 a.context.set_offline(True)
 a.reload()
 a.wait_for_function("last>0&&squad().length===2&&p.lv===25")
 assert not errors,errors
 print("OK grupo, migração e offline")
