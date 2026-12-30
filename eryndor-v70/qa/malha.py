"""Cobertura de rotas em cenário isolado e tela curta."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=320,height=568),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(45000)
 a.add_init_script("if(!localStorage.elden53)localStorage.elden53=JSON.stringify({prologue:true,lv:20,hp:480,vale:{resonance:10},pots:3,gold:56,party:true,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.elden53')
 a.wait_for_function('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 assert ev("""()=>{
   const start=structuredClone(p);
   try{
     for(const k of Object.keys(destinations)){
       p.routeKey=k;
       for(const z of [0,1,2,3,4,5,6,7,8,9,10,"porto","costa","mina"]){
         p.vale.zone=typeof z==="number"?z:0;
         p.harbor=z==="porto";p.coast=z==="costa";p.inCave=z==="mina";
         const a=nextGate();
         if(!a||!!a.final!==(destinations[k][1]===z))throw Error(k+":"+z);
         if(z===7){
           for(const [x,y] of [[550,165],[310,310],[794,590],[843,450],[273,448],[950,310],[155,590],[550,625]]){
             const line=roadPath(a,{x,y});
             if(line.length>=200||line.some(q=>!roadOpen(q.x,q.y)))throw Error(k+" fora da pista");
             for(let j=1;j<line.length;j++)if(dist(line[j],line[j-1])>16)throw Error(k+" salto");
           }
         }
       }
     }
     p.channel=3;p.routeKey="port";p.coast=true;p.inCave=false;
     return nextGate().x===485;
   }finally{p=start}
 }""")
 tap("Mochila");tap("Mundo");tap("Mapa das estradas");tap("Escolher destino");tap("Mirante")
 tap("Mochila");tap("Mundo");tap("Mapa das estradas")
 assert ev("card.scrollWidth<=card.clientWidth+1")
 a.screenshot(path='/tmp/curta54.png')
 tap("Parar de guiar")
 assert ev("!p.routeKey") and not errors,errors
 print("OK • 16 destinos, 14 origens, malha, barca, cancelamento")
