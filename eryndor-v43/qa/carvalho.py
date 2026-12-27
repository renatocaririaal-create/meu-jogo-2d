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
 a.add_init_script('if(!localStorage.elden39)localStorage.elden39=JSON.stringify({prologue:true,gold:37,party:false,lv:5,hp:180,fieldTrial:4,armor:2,blade:2,pots:2})')
 r=a.goto(sys.argv[1],timeout=50000)
 assert r.ok and "V0.43" in a.title()
 print(r.status,a.title())
 ev=a.evaluate
 def tap(s):a.get_by_role("button",name=s,exact=True).tap()
 def walk(k,cond):
  a.keyboard.down(k)
  try:a.wait_for_function(cond)
  finally:a.keyboard.up(k)
 try:
  a.wait_for_function("offline==='Offline pronto'")
  old=ev("localStorage.elden39")
  # Mantém o herói na praça e os monstros nos ninhos originais.
  ev("""()=>{p.company=newCompany();for(const h of p.company.heroes)if(!h.zone)h.zone=4}""")
  a.keyboard.down("Space");walk("d","p.x>=913");a.keyboard.up("Space")
  walk("d","p.x>=982")
  import base64
  def snap(name,condition):
   data=ev("""condition=>new Promise((done,fail)=>{
    const end=performance.now()+14000;
    function frame(){
      const w=p.company.beasts[15];
      if(eval(condition))done($("map").toDataURL());
      else if(performance.now()>end)fail(Error(condition));
      else requestAnimationFrame(frame)
    }
    frame()
   })""",condition)
   open("/tmp/"+name+".png","wb").write(base64.b64decode(data.split(",")[1]))
  snap("guarda","w.warn>.28&&w.warn<.49&&inHammerArc(w,p)")
  snap("impacto","w.crush>0")
  a.wait_for_function("p.company.beasts[15].warn>.89")
  walk("s","p.y>p.company.beasts[15].y+15")
  a.keyboard.down("Space")
  a.wait_for_function("p.company.beasts[15].offBalance>0")
  a.keyboard.up("Space")
  snap("quebra","w.offBalance>0")
  tap("Mochila");tap("Voltar")
  c.set_offline(True)
  assert a.reload().from_service_worker
  a.wait_for_function("last>0")
  assert ev("localStorage.elden39")==old
  assert ev("JSON.parse(localStorage.elden43).fieldTrial===4")
  assert not errors,errors
  print("OK ponte, luta, impacto, flanco, migração e offline")
  # Alvos isolados após o percurso, sem mover o personagem.
  assert ev("""()=>{
    const w={zone:0,kind:4,x:p.x-25,y:p.y,mark:{x:p.x,y:p.y},warn:.7,hp:200};
    if(!inHammerArc(w,p)||inHammerArc(w,{x:w.x+77,y:w.y})||
       inHammerArc(w,{x:w.x,y:w.y+20}))return false;
    landingShot=null;swing={art:0};strike=null;
    if(connectBlade(w,false)!==Math.ceil(strike.damage/2)||w.warn!==.7)return false;
    strike=null;if(connectBlade(w,true)!==strike.damage)return false;
    w.mark.x=w.x-15;strike=null;
    return connectBlade(w,false)===strike.damage+8&&w.warn===0&&w.offBalance===1.1
  }""")
  print("OK limites, guarda, Pulso e interrupção +8")
 finally:
  print(ev("({x:p.x,y:p.y,hp:p.hp,w:p.company.beasts[15]})"),errors)
  b.close()
