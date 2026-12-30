"""Caminhada e topologia pública das duas encruzilhadas. URL, nome das capturas."""
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium')
 a=b.new_page(viewport={'width':393,'height':740},is_mobile=True,has_touch=True)
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e,flush=True)))
 a.add_init_script("if(!localStorage.elden63)localStorage.elden63=JSON.stringify({prologue:true,lv:24,hp:480,party:true,time:9})")
 a.goto(sys.argv[1])
 if a.locator("#card.opening").is_visible():a.get_by_text("Pular abertura",exact=True).click()
 a.wait_for_function("last>0&&navigator.serviceWorker.controller")
 print('Malha em passos de dez',a.evaluate('''()=>{
   const exits=[[100,310],[100,590],[1000,310],[1000,590],[550,100],[550,680],[273,448],[843,450]];
   const visit=[[550,310]], seen=new Set(['550,310']);
   for(const [x,y] of visit)for(const [i,j] of [[x-10,y],[x+10,y],[x,y-10],[x,y+10]]){
     if(i<95||i>1010||j<100||j>688||seen.has(i+','+j)||!roadOpen(i,j))continue;
     seen.add(i+','+j);visit.push([i,j]);
   }
   if(!exits.every(([x,y])=>visit.some(([u,v])=>Math.hypot(x-u,y-v)<6)))throw Error('Trecho desconectado');
   return seen.size;
 }'''))
 def walk(k,end):
  a.keyboard.down(k)
  try:a.wait_for_function(end)
  finally:a.keyboard.up(k)
 def shot(name):
  print(name,a.evaluate('[p.x,p.y,p.vale.zone]'),flush=True)
  a.screenshot(path='/tmp/'+sys.argv[2]+name+'.jpg',quality=88)
 walk('s','!!crossing')
 a.wait_for_function('!crossing&&p.vale.zone===7')
 walk('s','p.y>=310');shot('norte')
 walk('s','p.y>=586');shot('sul')
 walk('w','p.y<=310')
 walk('d','p.x>=931');shot('leste')
 walk('d','!!crossing')
 a.wait_for_function('!crossing&&p.vale.zone===1')
 shot('trevo')
 assert not errors,errors
 b.close()
