"""Teste de HUD, modo leve, falha de gravação e recuperação de entregas da V0.20."""
from playwright.sync_api import sync_playwright,expect
import sys,json
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 for mine in [False,True]:
  c=b.new_context(viewport=dict(width=393,height=852),has_touch=True,device_scale_factor=3)
  a=c.new_page()
  errors=[]
  a.on("pageerror",lambda e:errors.append(str(e)))
  a.set_default_timeout(22000)
  old=json.dumps(dict(q=4 if mine else 3,caveQuest=2 if mine else 0,dead=[4],prologue=True,
     hp=20,pots=2,gold=80,vow="mira" if mine else "",items={}))
  a.add_init_script('if(!localStorage.elden20)localStorage.elden20='+json.dumps(old))
  a.goto(sys.argv[1],timeout=45000)
  ev=a.evaluate
  def tap(label):a.get_by_role("button",name=label,exact=True).tap()
  a.wait_for_function("offline==='Offline pronto' && last>0")
  assert ev('quantity("Núcleo de cristal")' if mine else 'quantity("Badalo de cristal")')==1
  if not mine:
   assert ev("""()=>{const write=Storage.prototype.setItem;
    Storage.prototype.setItem=()=>{throw Error("quota")};
    quickHeal();Storage.prototype.setItem=write;
    return p.hp===20&&p.pots===2&&!saved}""")
   tap("Usar poção")
   assert ev("p.hp===70&&p.pots===1&&saved")
   a.wait_for_function("t-lastDrink>.46")
   a.keyboard.press("h")
   assert ev("p.hp===100&&p.pots===0")
   tap("Pulso arcano")
   a.wait_for_function("$('spell').dataset.wait.length>0")
   a.keyboard.down("w")
   a.wait_for_function("p.y<=328")
   a.keyboard.up("w")
   for x,y in [(393,852),(852,393),(320,568),(568,320)]:
    a.set_viewport_size(dict(width=x,height=y))
    a.wait_for_timeout(450)
    bad=ev("""()=>{const ids=['stats','task','quickHeal','bag','stick','hit','spell','guard','swap','dash','use'];
    const rect=i=>$(i).getBoundingClientRect(),bad=[];
    ids.forEach((i,j)=>{const r=rect(i);
     if(!r.width||r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight)bad.push(i);
     for(const k of ids.slice(j+1)){const q=rect(k);
       if(r.left<q.right&&r.right>q.left&&r.top<q.bottom&&r.bottom>q.top)bad.push([i,k]);}
    });return bad}""")
    assert not bad,(x,bad)
    print("HUD",x,y,"OK",flush=True)
    assert ev("$('toast').getBoundingClientRect().height<85")
    if x==393:a.screenshot(path='/tmp/hud21.png',scale="css")
   a.set_viewport_size(dict(width=852,height=393))
   a.wait_for_function("res===3")
   before=ev('C.width*C.height')
   tap("Mochila")
   ev("window.clears=0;const clear=ctx.clearRect.bind(ctx);ctx.clearRect=(...args)=>{clears++;clear(...args)};true")
   a.wait_for_timeout(800)
   assert ev('clears')<=1
   tap("Ajustes");tap("Modo leve • desligado")
   a.wait_for_function("res===1.75")
   print("pixels",before,ev("C.width*C.height"),flush=True)
   assert ev("C.width*C.height")<before*.4
  else:
   a.keyboard.down("w")
   a.wait_for_function("p.y<=328")
   a.keyboard.up("w")
  tap("Falar • Mira")
  tap("Receber 120 moedas e runa" if mine else "Receber 100 moedas")
  c.set_offline(True)
  assert a.reload().from_service_worker
  assert ev("p.gold")== (200 if mine else 180)
  assert ev('p.caveQuest===3&&quantity("Runa do eco")===1' if mine else 'p.q===4&&p.lightMode&&res===1.75&&p.pots===0')
  assert ev('localStorage.elden20')==old
  assert not errors,errors
  print("Entrega, migração e offline OK",mine,flush=True)
  c.close()
 b.close()
