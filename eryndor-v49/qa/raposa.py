"""Importação da bênção, controles e cenários de combate isolados."""
import sys
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 a=b.new_page(viewport=dict(width=393,height=852),has_touch=True)
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.set_default_timeout(22000)
 a.add_init_script('if(!localStorage.elden22)localStorage.elden22=JSON.stringify({grove:3,prologue:true,hp:108,party:true})')
 a.goto(sys.argv[1])
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def menu():
  tap("Mochila");tap("Grupo");tap("Raposa espiritual")
 a.wait_for_function("offline==='Offline pronto' && last>0")
 old=ev("localStorage.elden22")
 assert ev("foxActive()&&p.foxMode==='sun'&&max()===108")
 a.keyboard.down("d")
 a.wait_for_function("p.x>=450")
 a.keyboard.up("d")
 a.wait_for_timeout(700)
 assert ev("dist(p,spiritFox)<50 && spiritFox.x>400 && dist(ally,spiritFox)>17")
 a.screenshot(path='/tmp/fox23.png')
 menu()
 a.screenshot(path='/tmp/foxcard.png')
 expect(a.locator("#card")).to_contain_text("Chama solar · 0/4")
 tap("Voltar");tap("Voltar")
 assert ev("""()=>{
   const before=Math.random;Math.random=()=>.99;
   try{
    const [a,b]=enemies;
    for(const [i,e] of [a,b].entries())Object.assign(e,{x:p.x+30+i*9,y:p.y,hp:1000,life:1000});
    const base=spellDamage();
    for(let j=1;j<=4;j++){
      const hp=a.hp;t+=2;magic=0;attack(true);
      if(p.foxHits!==j%4||a.hp!==b.hp||hp-a.hp!==base+(j===4?8:0))return false;
    }
    return true;
   }finally{Math.random=before}
 }""")
 menu();tap("Véu lunar")
 assert ev("""()=>{
    for(let j=0;j<8;j++){strike=null;strikeDamage(false)}
    return p.foxWard&&p.foxHits===0&&save()
 }""")
 a.context.set_offline(True)
 assert a.reload().from_service_worker
 a.wait_for_function("last>0")
 assert ev("""()=>{
    if(p.foxMode!=='moon'||!p.foxWard)return false;
    dashTime=.12;if(incoming(18)!==0||!p.foxWard)return false;
    dashTime=0;guardStart=t;if(incoming(18)!==0||!p.foxWard)return false;
    guardStart=-10;
    return incoming(18)===6&&!p.foxWard&&incoming(18)===18;
 }""")
 menu();tap("Descansar")
 assert ev("!foxActive()&&foxCharge()===0&&p.foxHits===0")
 menu();tap("Chama solar")
 assert ev("foxActive()&&p.foxHits===0&&localStorage.elden22") ==old
 assert not errors,errors
 print("OK • V0.22, caminhada, área, proteção única, defesa, esquiva, troca de modo e offline")
 b.close()
