"""Casos isolados de balanceamento. O percurso a pé está em vigilias.py."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 a=b.new_page(viewport=dict(width=393,height=710),has_touch=True)
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.add_init_script("if(!localStorage.elden49)localStorage.elden49=JSON.stringify({prologue:true,lv:18,hp:440,vale:{zone:4},bruma:{wins:7,oath:2,seal:{power:10,tier:1},spare:{power:12,tier:1}},x:764,y:380})")
 a.goto(sys.argv[1])
 a.wait_for_function('last>0&&navigator.serviceWorker.controller')
 ev=a.evaluate
 def tap(label):a.get_by_role('button',name=label,exact=True).tap()
 assert ev('!valeFoes.length&&p.bruma.oath===2')
 tap('Zel');tap('Acender lampião');tap('Voltar')
 a.keyboard.down('a')
 a.wait_for_function('p.x<345')
 a.keyboard.up('a')
 tap('Ari');tap('Acender lampião');tap('Voltar')
 assert ev('p.bruma.lights===3&&p.bruma.oath===2')
 ev('brumaMenu()')
 tap('Equipar reserva (+2)')
 assert ev('sealBonus()===17')
 tap('Voltar')
 assert ev("""()=>{
   guardStart=t;
   if(incoming(10)!==0||counterEnd-t!==2)return false;
   let e={x:p.x-4,y:p.y,hp:500,openUntil:t+1};
   strike=null;
   const first=sentinelDamage(e,true),normal=strike.damage;
   if(first!==Math.ceil(normal*1.45)||sentinelDamage(e,true)!==normal)return false;
   for(const id of [0,2]){
     const f={id,x:p.x,y:p.y+90,home:{x:p.x,y:p.y+90},wait:0,wind:0};
     sentinelStep(f,.03);
     if(f.wind>0)return false;
   }
   return true;
 }""")
 assert not errors,errors
 print("OK partida concluída, ordem inversa, juramento do Sol, selos, janela de defesa, brecha única e estrada segura")
