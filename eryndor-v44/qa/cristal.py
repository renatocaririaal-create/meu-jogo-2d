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
 a.add_init_script('if(!localStorage.elden43)localStorage.elden43=JSON.stringify({prologue:true,gold:37,party:false,lv:5,hp:180,fieldTrial:4,armor:2,blade:2,pots:2})')
 r=a.goto(sys.argv[1],timeout=50000)
 assert r.ok and "V0.44" in a.title()
 print(r.status,a.title())
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden43")
  # Mantém o herói na praça e os monstros nos ninhos originais.
  ev("""()=>{p.company=newCompany();for(const h of p.company.heroes)if(!h.zone)h.zone=4}""")
  walk("d","p.x>=728")
  import base64
  def snap(name,cond):
   raw=ev("""cond=>new Promise((done,fail)=>{
    const start=performance.now();
    function check(){
      const e=enemies[0];
      if(eval(cond))done($("map").toDataURL());
      else if(performance.now()-start>18000)fail(Error(cond));
      else requestAnimationFrame(check)
    }check()
   })""",cond)
   open('/tmp/'+name+'.png','wb').write(base64.b64decode(raw.split(',')[1]))
  snap("crouch","e.warn>.4&&e.warn<.55")
  snap("flight","e.jump>12")
  guard=a.locator("#guard").bounding_box()
  a.wait_for_function("canReflect(enemies[0])&&enemies[0].warn>.15&&dist(p,enemies[0].mark)<23")
  a.touchscreen.tap(guard["x"]+guard["width"]/2,guard["y"]+guard["height"]/2)
  snap("wave","e.ripple&&e.ripple.age>.07")
  assert ev("counterEnd>t&&enemies[0].stunned>0")
  a.keyboard.down("Space")
  a.wait_for_function("enemies[0].hp<32")
  a.keyboard.up("Space")
  tap("Mochila");tap("Voltar")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden43")==old
  assert ev("JSON.parse(localStorage.elden44).fieldTrial===4&&!enemies[0].ripple")
  # Após o percurso, teste isolado dos limites e da interrupção.
  assert ev("""()=>{
    const [frog,plant,flank,scout,boss]=enemies;
    p.dead=[];
    Object.assign(frog,{x:p.x+22,y:p.y,warn:.01,duration:.64,origin:{x:p.x+42,y:p.y},mark:{x:p.x,y:p.y},radius:24});
    for(const e of [plant,scout,flank,boss])Object.assign(e,{x:p.x+(e===scout?106:85),y:p.y,warn:.5,duration:.92,origin:{x:p.x+80,y:p.y},mark:{x:p.x,y:p.y},radius:23});
    guardStart=t-.1;
    const hp=p.hp;
    updateEnemies(.02);
    if(p.hp!==hp||!frog.ripple||plant.warn||!plant.stunned||!scout.warn||!flank.warn||!boss.warn)return false;
    frog.stunned=0;frog.ripple=null;frog.warn=.01;guardStart=t-.4;
    updateEnemies(.02);
    return !frog.ripple&&p.hp<hp
  }""")
  assert not errors,errors
  print("OK V43 → V44, ponte, defesa, golpe, alcance, guarda precoce e offline")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,e:enemies[0]})"),errors)
  b.close()
