"""Partida após as feras. Caminhada desde a praça e combate pelos controles."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport={"width":393,"height":852},has_touch=True)
 a=c.new_page()
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(25000)
 a.add_init_script('if(!localStorage.elden28)localStorage.elden28=JSON.stringify({prologue:true,gold:37,q:4,hunt:3,lv:7,hp:220,party:true,dead:[4],blade:2,maxBlade:2,armor:2,maxArmor:2})')
 a.goto(sys.argv[1],timeout=50000)
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden28")
  tap("Mochila");tap("Mundo");tap("Mapa de Elden");tap("Cervo de Cinza");tap("Seguir trilha")
  assert ev("p.pin==='stag'")
  a.keyboard.down("Space")
  walk("d","p.x>=812")
  walk("s","p.y>=523")
  a.keyboard.up("Space")
  tap("Tocar galhada");tap("Desafiar o cervo")
  a.wait_for_function("stag.warn>0")
  walk("w","p.y<=475")
  a.wait_for_function("stag.warn===0")
  walk("s","p.y>=523")
  a.keyboard.down("Space")
  a.wait_for_function("stag.phase")
  a.keyboard.up("Space")
  a.wait_for_function("stag.warn>0&&stag.ring")
  a.screenshot(path="/tmp/cervo.png")
  tap("Pulso arcano")
  assert ev("stag.warn===0&&stag.cd>.7")
  a.keyboard.down("Space")
  a.wait_for_function("p.stagWon")
  a.keyboard.up("Space")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("p.stagWon&&!stagOpen()&&!stagNear()&&p.hunt===3&&localStorage.elden28")==old
  assert ev("""()=>{
    const rnd=Math.random;
    try{
      Math.random=()=>.99;chain=0;strike=null;swing={art:0,counter:true};
      return strikeDamage(false)===Math.round(dmg()*1.8)+8;
    }finally{Math.random=rnd}
  }""")
  assert not errors,errors
  print("OK percurso, duas fases, interrupção, offline e contra-ataque")
 except Exception:
  print(errors,ev("[p.x,p.y,p.hp,stag,$('use').textContent]"),flush=True)
  raise
 b.close()
