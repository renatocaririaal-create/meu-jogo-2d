"""Cenários controlados de colisão e de efeitos das relíquias."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=320,height=568),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(40000)
 a.add_init_script("if(!localStorage.elden52)localStorage.elden52=JSON.stringify({prologue:true,lv:20,hp:480,art:0,vale:{victories:15,ring:true,sun:true},ridge:{silk:true},pots:5,mill:2,time:9})")
 assert a.goto(sys.argv[1],timeout=60000).ok
 ev=a.evaluate
 old=ev('localStorage.elden52')
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 assert ev("""()=>{
    for(const [pattern,y,hit] of [["disk",48,true],["disk",50,false],["ring",28,false],["ring",63,true],["ring",142,false],["split",0,false],["split",55,true],["ray",26,true],["ray",30,false]]){
      if(crownDanger({pattern,tx:0,ty:0},{x:0,y})!==hit)return false;
    }
    const before=p.hp;
    const e={id:3,x:p.x+25,y:p.y,wind:.01,tx:p.x,ty:p.y,pattern:"ray",trial:true};
    crownStep(e,.02);
    if(p.hp>=before||e.open)return false;
    dash();const normal=dashDelay;
    p.vale.resonance=10;dashDelay=dashTime=0;dash();
    if(Math.abs(normal-dashDelay-.2)>.001)return false;
    p.vale.ring=false;dashDelay=dashTime=0;dash();
    if(normal!==dashDelay)return false;
    const random=Math.random;
    try{
      Math.random=()=>.95;
      const roll=(on,counter)=>{
        p.vale.resonance=on?10:0;chain=0;swing={counter,art:0};strike=null;
        return strikeDamage(false)
      };
      if(roll(true,true)-roll(false,true)!==12||roll(true,false)!==roll(false,false))return false;
      p.vale.sun=false;
      return roll(true,true)===roll(false,true);
    }finally{Math.random=random}
 }""")
 assert not errors,errors
 print("OK • áreas de dano, esquiva, contra-ataque, remoção")
