"""Caminhada da Forja de Elden à Fogueira dos Pinheiros pelos controles."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(60000)
 a.add_init_script("if(!localStorage.elden64)localStorage.elden64=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,channel:3,pots:3,gold:56,party:true,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.elden64')
 a.wait_for_function('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:a.wait_for_function(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    a.wait_for_function(f'!crossing&&p.vale.zone==={z}')
 def shot(name):
    a.wait_for_timeout(190)
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.watch.resin,tusk?.phase]'))
    a.screenshot(path='/tmp/'+sys.argv[3]+name+".jpg",quality=90)
 wait=a.wait_for_function
 try:
    assert ev("p.lv===20&&p.party&&p.grove===3&&p.channel===3")
    move("a","p.x<=180");shot("forja")
    move("d","p.x>=320");cross("s",7);move("s","p.y>=587");cross("a",6)
    move("a","p.x<=902");shot("portal")
    print(ev("""()=>{
      const seen=new Set(['952,478']),queue=[[952,478]];
      for(const [x,y] of queue)for(const [u,v] of [[x+8,y],[x-8,y],[x,y-8],[x,y+8]]){
        if(u<86||v<210||u>1014||v>686||seen.has(u+','+v))continue;
        seen.add(u+','+v);queue.push([u,v]);
      }
      for(const point of [...landmarks,tuskGate,lostBag59,{x:1001,y:478}])
        if(!queue.some(([x,y])=>dist({x,y},point)<7))throw Error("fora da malha");
      return seen.size;
    }"""))
    move("s","p.y>=613");move("a","p.x<=710");shot("pista")
    assert ev("resinNear()")
    move("a","p.x<=490");move("w","p.y<=427");shot("fogo")
    assert ev("watchNear()===3")
    assert not errors
 finally:b.close()
