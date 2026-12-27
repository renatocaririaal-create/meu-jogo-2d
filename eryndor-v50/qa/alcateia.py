"""Percurso a pé da praça à mina com uma partida após o juramento."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden44)localStorage.elden44=JSON.stringify({prologue:true,gold:37,q:4,caveQuest:1,dead:[4],vow:"luna",party:false,lv:5,hp:180,fieldTrial:4,armor:2,blade:2,pots:2})')
 r=a.goto(sys.argv[1],timeout=50000)
 assert r.ok and "V0.50" in a.title()
 print(r.status,a.title())
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden44")
  a.keyboard.down("Space")
  walk("d","p.x>=1180")
  a.keyboard.up("Space")
  tap("Entrar na mina")
  a.wait_for_function("p.inCave&&caveEnemies.length===4")
  hp=ev("p.hp")
  import base64
  def snap(name,cond):
   data=ev("""cond=>new Promise((done,fail)=>{
    const start=performance.now();
    function frame(){
      const e=caveEnemies[0];
      if(eval(cond))done($('map').toDataURL());
      else if(performance.now()-start>9000)fail(Error(cond));
      else requestAnimationFrame(frame)
    }frame()
   })""",cond)
   open("/tmp/"+name+".png","wb").write(base64.b64decode(data.split(",")[1]))
  walk("d","p.x>=169")
  snap("mira45","e.warn>.45")
  lane=ev("JSON.stringify(caveEnemies[0].lane)")
  walk("w","p.y<=259")
  snap("bote45","e.leap>5")
  snap("erro45","e.openFor>.6")
  assert ev("p.hp")==hp and ev("JSON.stringify(caveEnemies[0].lane)")==lane
  a.keyboard.down("Space")
  a.wait_for_function("caveEnemies[0].hp<60")
  a.keyboard.up("Space")
  assert ev("strike.shown===strike.damage+7")
  a.wait_for_function("caveEnemies[0].contact&&caveEnemies[0].impact>0")
  assert ev("p.hp")==hp-10
  a.wait_for_function("caveEnemies[0].impact<=0")
  assert ev("p.hp")==hp-10
  tap("Mochila");tap("Voltar")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0&&p.inCave")
  assert ev("localStorage.elden44")==old
  assert ev("JSON.parse(localStorage.elden50).caveQuest===1&&caveEnemies.length===4")
  walk("a","p.x<=100")
  tap("Sair da mina")
  assert ev("!p.inCave&&p.caveQuest===1")
  # Verificações isoladas após a saída. Sem alterar o percurso do jogador.
  assert ev("""()=>{
    const [a,b,,boss]=caveEnemies;
    for(const e of [a,b])Object.assign(e,{x:p.x-50,y:p.y,hp:60,warn:0,openFor:0,impact:0,cd:0});
    tickCaveEnemies(.016);
    if(!a.warn||b.warn)return false;
    a.openFor=1;strike=null;
    if(connectBlade(a,true)!==strike.damage)return false;
    strike=null;
    return connectBlade(boss,false)===strike.damage
  }""")
  assert not errors,errors
  print("OK V44 → V50, caminhada, bote, +7, dano único, recarga e saída offline")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,e:caveEnemies[0]})"),errors)
  b.close()
