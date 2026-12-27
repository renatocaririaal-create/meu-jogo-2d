"""Percurso a pé com a companhia em outras regiões para isolar o duelo."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden42)localStorage.elden42=JSON.stringify({prologue:true,gold:37,party:false,lv:5,hp:180,fieldTrial:4,armor:2,blade:2,pots:2})')
 r=a.goto(sys.argv[1],timeout=50000)
 assert r.ok and "V0.43" in a.title()
 print(r.status,a.title())
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden42")
  # Mantém o herói na praça e os monstros nos ninhos originais.
  ev("""()=>{p.company=newCompany();for(const h of p.company.heroes)if(!h.zone)h.zone=4}""")
  walk("d","p.x>=740")
  import base64
  def snap(name,cond):
   a.wait_for_function(cond)
   raw=ev("$('map').toDataURL()")
   open("/tmp/"+name+".png","wb").write(base64.b64decode(raw.split(",")[1]))
  snap("flor","enemies[1].warn>.62&&dist(p,enemies[1].mark)<10")
  walk("w","p.y<=321")
  snap("brotos","snare&&snare.age>.13")
  walk("s","p.y>=355")
  snap("preso","enemies.some(e=>e.tangled&&e.stunned>0)")
  target=ev("enemies.find(e=>e.tangled).id")
  foe="enemies["+str(target)+"]"
  assert ev("!snare && !"+foe+".jump && !"+foe+".warn")
  hp=ev(foe+".hp")
  tap("Pulso arcano")
  assert ev(foe+".hp")<hp
  assert ev("p.chime===1&&trackedPoint('chime')===chimeSpot")
  a.keyboard.down("Space")
  walk("d","p.x>=764")
  walk("s","p.y>=518")
  a.keyboard.up("Space")
  walk("a","p.x<=746")
  snap("sino","chimeNear()")
  assert ev("localStorage.elden42")==old
  tap("Mochila");tap("Voltar")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0&&p.chime===1")
  if not ev("chimeNear()"):
   walk("d","p.x>=764")
   walk("s","p.y>=518")
   walk("a","p.x<=746")
  tap("Ouvir o sino");tap("Chamar Ivo")
  def shield():a.locator("#guard").tap()
  shield()
  assert ev("chiming.hits===0")
  snap("resposta","chimeBlue()")
  a.screenshot(path="/tmp/azulfull.png")
  a.wait_for_function("chimeBlue()&&t-guardStart>1.35&&chiming.age<1.8")
  shield()
  assert ev("chiming.hits===1")
  a.screenshot(path="/tmp/guarda.png")
  a.wait_for_function("chimeBlue()&&t-guardStart>=1.35")
  shield()
  tap("Guardar o badalo")
  assert ev("p.chime===2&&!trackedPoint('chime')&&!chimeNear()")
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden42")==old
  assert ev("JSON.parse(localStorage.elden43).chime===2&&!chiming")
  a.keyboard.down("Space")
  walk("d","p.x>=764");walk("w","p.y<=349");walk("a","p.x<=563")
  a.keyboard.up("Space")
  tap("Falar • Ivo")
  assert "Ouvi a sua resposta" in a.locator("#card").inner_text()
  tap("Voltar")
  # Teste isolado de duas colisões sob a mesma defesa.
  assert ev("""()=>{magic=2.7;guardStart=t;incoming(3);incoming(3);
    return Math.abs(magic-1.7)<.001}""")
  assert not errors,errors
  print("OK V42 → V43, ponte, cipós, sino offline, retorno a Ivo, defesa e persistência")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,chime:p.chime,chiming})"),errors)
  b.close()
