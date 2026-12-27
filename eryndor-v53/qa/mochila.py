"""Validação da mochila em pé, deitada e após recarga offline."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":665},has_touch=True,is_mobile=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(9000)
 a.add_init_script("""if(!localStorage.elden49)localStorage.elden49=JSON.stringify({prologue:true,gold:3488,lv:25,hp:491,party:true,pots:15,items:{"Cristal azul":43,"Gel de slime":124,"Presa de lobo":14,"Runa do eco":1,"Badalo de cristal":1}})""")
 r=a.goto(sys.argv[1],timeout=50000)
 assert r.ok and "V0.53" in a.title()
 print(r.status,a.title())
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden49")
  tap("Mochila")
  for x,y in [(393,665),(320,568),(852,393),(667,320),(393,852)]:
   a.set_viewport_size(dict(width=x,height=y))
   tap("Itens")
   a.screenshot(path=f'/tmp/items{x}_{y}.png')
   assert ev("""()=>{const c=$("card"),b=c.querySelector(".packBody");
     const v=c.querySelector("footer button").getBoundingClientRect();
     return v.bottom<=innerHeight&&b.scrollWidth<=b.clientWidth+1&&b.clientHeight>80&&c.scrollHeight<=c.clientHeight+1}"""),(x,y)
   if y==665:
    dev=c.new_cdp_session(a)
    for j in range(12):
     dev.send("Input.dispatchTouchEvent",dict(type="touchStart" if not j else "touchMove",touchPoints=[dict(x=160,y=535-18*j)]))
    dev.send("Input.dispatchTouchEvent",dict(type="touchEnd",touchPoints=[]))
    a.wait_for_function("document.querySelector('.packBody').scrollTop>50")
    assert ev("document.querySelector('footer button').getBoundingClientRect().bottom<innerHeight")
   for label in ["Herói","Grupo","Mundo","Ajustes"]:
    tap(label)
    if y==665:a.screenshot(path='/tmp/'+label+'.png')
    assert ev("document.querySelectorAll('.packPane:not([hidden])').length===1")
   print("OK",x,y)
  tap("Recomeçar");tap("Voltar")
  assert ev("p.gold===3488&&packTab===4")
  tap("Mundo");tap("Mapa de Elden");tap("Voltar")
  assert ev("packTab===3")
  tap("Itens");tap("Equipamento");tap("Voltar")
  tap("Poção × 15")
  assert ev("p.pots===14&&p.hp>491")
  tap("Mochila");tap("Voltar")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden49")==old
  assert ev("p.pots===14&&p.gold===3488&&JSON.parse(localStorage.elden53).pots===14")
  # Perfil separado salvo em Bruma, sem movimentação artificial.
  d=b.new_context(viewport={"width":393,"height":665},has_touch=True)
  br=d.new_page()
  br.on("pageerror",lambda e:errors.append(str(e)))
  br.add_init_script("localStorage.elden49=JSON.stringify({prologue:true,vale:{zone:4},x:550,y:330})")
  br.goto(sys.argv[1],timeout=50000)
  br.set_default_timeout(9000)
  for label in ["Mochila","Herói","Selos de Bruma"]:
   br.get_by_role("button",name=label,exact=True).tap()
  expect(br.locator("#card")).to_contain_text("Coroa de Bruma")
  print("OK rolagem e selos de Bruma")
  assert not errors,errors
  print("OK V49 → V53, abas, equipamento, mapa, reinício cancelado, poção e offline")
 finally:
  print(errors)
  b.close()
