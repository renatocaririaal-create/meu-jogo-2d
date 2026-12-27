"""Prévia, equipamentos e importação de partida em telas pequenas."""
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=sys.argv[2])
 page=b.new_page(viewport={"width":393,"height":852},has_touch=True)
 page.set_default_timeout(15000)
 errors=[]
 page.on("pageerror",lambda e:errors.append(str(e)))
 page.add_init_script("""if(!localStorage.elden17)localStorage.elden17=JSON.stringify({
    maxArmor:2,maxBlade:2,armor:2,blade:2,prologue:true,q:4,vow:'mira',echo:true,dead:[4]})""")
 page.goto(sys.argv[1])
 def tap(s):page.get_by_role("button",name=s,exact=True).tap()
 ev=page.evaluate
 old=ev('localStorage.elden17')
 images=set()
 for i,(x,y,nextItem) in enumerate([(393,852,'Sabre de Elden'),(852,393,'Colete de couro'),(320,568,'Espada de viajante'),(393,852,'Túnica'),(852,393,'Voltar')]):
  page.set_viewport_size(dict(width=x,height=y))
  tap("Mochila")
  tap("Equipamento")
  page.locator('#outfit').wait_for()
  assert ev('card.scrollWidth<=card.clientWidth+1 && outfit.width===320')
  images.add(ev('outfit.toDataURL()'))
  if len(sys.argv)>3:page.screenshot(path=sys.argv[3]+str(i)+'.png')
  tap(nextItem)
 assert len(images)==5
 page.reload()
 assert ev("p.echo && p.vow==='mira' && p.blade===0 && p.armor===0 && !paused()")
 assert ev('localStorage.elden17')==old
 assert not errors,errors
 print("OK • cinco combinações, três telas e save V0.17 preservado")
