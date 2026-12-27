"""Defesa na ponte, recarga offline e cenários isolados de impacto."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden34)localStorage.elden34=JSON.stringify({prologue:true,gold:37,party:false,fieldTrial:4,lv:5,hp:180,armor:2,blade:2,pots:2})')
 a.goto(sys.argv[1],timeout=50000)
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden34")
  walk("d","p.x>=740")
  import base64
  def snap(name,cond):
   a.wait_for_function(cond)
   raw=ev("$('map').toDataURL()")
   open("/tmp/"+name+".png","wb").write(base64.b64decode(raw.split(",")[1]))
  button=a.locator("#guard").bounding_box()
  snap("azul","canReflect(enemies[1])&&dist(p,enemies[1].mark)<23")
  a.wait_for_function("enemies[1].warn>.45")
  a.wait_for_function("canReflect(enemies[1])&&dist(p,enemies[1].mark)<23")
  a.touchscreen.tap(button["x"]+button["width"]/2,button["y"]+button["height"]/2)
  snap("volta","!!enemies[1].rebound")
  snap("cipos","enemies[1].bound&&enemies[1].stunned>0")
  assert ev("counterEnd>t && p.fieldTrial===4")
  assert ev("p.chime===1&&trackedPoint('chime')===chimeSpot")
  a.keyboard.down("Space")
  a.wait_for_function("p.dead.includes(0)")
  a.keyboard.up("Space")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden34")==old
  assert ev("JSON.parse(localStorage.elden52).fieldTrial===4")
  assert not errors,errors
  print("OK ponte, defesa perfeita, retorno, imobilização, combate, migração V34 e offline")
  # Cenários isolados após o percurso. O herói permanece onde parou.
  assert ev("""()=>{
    const [far,plant,near,scout,boss]=enemies;
    p.dead=[];guardStart=t-.35;dashTime=0;
    const hp=p.hp;
    Object.assign(plant,{x:p.x+60,y:p.y,warn:.01,duration:.92,radius:23,mark:{x:p.x,y:p.y}});
    updateEnemies(.02);
    if(plant.rebound||p.hp>=hp)return false;
    Object.assign(scout,{x:p.x+55,y:p.y,warn:.01,duration:.92,radius:23,mark:{x:p.x,y:p.y}});
    guardStart=t;
    updateEnemies(.02);
    if(!scout.rebound)return false;
    Object.assign(near,{x:scout.x+40,y:p.y,warn:.3,jump:15});
    Object.assign(far,{x:scout.x-90,y:p.y});
    Object.assign(boss,{x:scout.x+10,y:p.y});
    returnSeed(scout,.33);
    return scout.stunned===.95&&near.stunned===.95&&!near.warn&&!near.jump&&!far.stunned&&!boss.stunned
  }""")
  print("OK guarda antecipada, onda laranja, alcance e imunidade do chefe")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,dead:p.dead})"),errors)
  b.close()
