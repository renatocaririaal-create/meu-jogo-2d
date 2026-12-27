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
 a.add_init_script('if(!localStorage.elden41)localStorage.elden41=JSON.stringify({prologue:true,gold:37,party:false,lv:5,hp:180,fieldTrial:4,armor:2,blade:2,pots:2})')
 r=a.goto(sys.argv[1],timeout=50000)
 assert r.ok and "V0.48" in a.title()
 print(r.status,a.title())
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden41")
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
  tap("Mochila");tap("Voltar")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden41")==old
  assert ev("JSON.parse(localStorage.elden48).fieldTrial===4&&!snare")
  # Cenários isolados após a recarga, sem mover o herói.
  assert ev("""()=>{
    const a=enemies[0],b=enemies[2];
    p.dead=[];
    snare={x:p.x,y:p.y,age:.4};
    Object.assign(a,{x:p.x,y:p.y,jump:9});
    Object.assign(b,{x:p.x+90,y:p.y});
    tickSnare(.02);
    if(!snare||a.tangled)return false;
    a.jump=0;tickSnare(.02);
    if(snare||!a.tangled||b.tangled||a.stunned!==2)return false;
    snare={x:p.x,y:p.y,age:2.79};a.tangled=false;
    tickSnare(.02);
    return !snare&&!a.tangled
  }""")
  assert not errors,errors
  print("OK V41 → V48, ponte, cipós, golpe e offline")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,s:snare,e:enemies[0]})"),errors)
  b.close()
