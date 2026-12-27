"""Troca pelo toque, caminhada e disparo no bosque, sem mover entidades pelo teste."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 a=b.new_page(viewport=dict(width=393,height=852),has_touch=True)
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(22000)
 a.add_init_script('if(!localStorage.elden26)localStorage.elden26=JSON.stringify({prologue:true,gold:1234,party:true,tactic:2})')
 a.goto(sys.argv[1])
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 a.wait_for_function("offline==='Offline pronto' && last>0")
 old=ev("localStorage.elden26")
 tap("Trocar para Arco")
 assert ev("p.art===2&&p.reserve===0")
 a.keyboard.down("d")
 a.wait_for_function("p.x>=680")
 a.keyboard.up("d")
 assert ev("""()=>{
   attack(false);
   const delay=cd;
   swapWeapon();
   return p.art===0&&projectile?.art===2&&delay===cd&&cd>0;
 }""")
 a.wait_for_function("p.mastery[2].hits===1")
 assert ev("!p.mastery[0].hits")
 a.keyboard.press("r")
 assert ev("p.art===2")
 tap("Mochila");tap("Herói");tap("Artes de combate")
 a.get_by_text("Cajado · alcance",exact=False).last.tap()
 assert ev("p.art===3&&p.reserve===2")
 assert ev("""()=>{
   const write=Storage.prototype.setItem;
   try{Storage.prototype.setItem=()=>{throw Error("quota")};swapWeapon()}
   finally{Storage.prototype.setItem=write}
   if(p.art!==3||p.reserve!==2)return false;
   aid=0;guardStart=-10;incoming(20);bag();
   return aid===5&&save();
 }""")
 a.context.set_offline(True)
 assert a.reload().from_service_worker
 a.wait_for_function("last>0")
 assert ev("aid>0&&p.art===3&&p.reserve===2&&localStorage.elden26")==old
 tap("Trocar para Arco")
 assert ev("p.reserve===3&&p.art===2")
 assert not errors,errors
 print("OK arco em voo, recarga, maestria, falha de escrita, Luna e troca offline")
