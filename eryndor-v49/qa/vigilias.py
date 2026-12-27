"""Da praça às duas vigílias ou às duas masmorras, só pelos controles."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(40000)
 a.add_init_script("if(!localStorage.elden48)localStorage.elden48=JSON.stringify({prologue:true,lv:20,hp:480,art:2,pots:5,mill:2,time:9})")
 assert a.goto(sys.argv[1],timeout=60000).ok
 ev=a.evaluate
 old=ev('localStorage.elden48')
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 def tap(name):a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    wait(f'!crossing&&p.vale.zone==={z}')
 def shot(name):
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.bruma.wins,p.bruma.lights,p.vale.victories]'))
    a.screenshot(path='/tmp/'+name+'.png')
 def fight(id,name):
    target=f"valeFoes.find(e=>e.id==={id})"
    wait(target+".wind>0")
    shot(name+"aviso")
    a.keyboard.press('Shift')
    wait(target+".openUntil>t")
    shot(name+"brecha")
    a.keyboard.press('q')
    a.keyboard.down('Space')
    try:wait('!'+target+'||'+target+'.hp<=0')
    finally:a.keyboard.up('Space')
    shot(name+"fim")
 def signal(who):
    tap(who);tap('Acender lampião')
    wait("!$('modal').hidden")
    tap('Voltar')
 try:
    assert ev('p.mill===2&&p.lv===20')
    cross('s',7)
    if 'vale' in sys.argv:
      move('s','p.y>=307')
      cross('d',1)
      for i,x,label in [(0,510,'Cripta de Gelo'),(2,1460,'Templo Solar')]:
        move('d',f'p.x>={x}')
        tap(label)
        wait(f'p.vale.zone==={2+i//2}')
        move('d','p.x>=224')
        fight(i,'vale'+str(i))
        move('a','p.x<=125')
        tap('Sair')
      assert ev('(p.vale.victories&5)===5')
    else:
      move('s','p.y>=585')
      cross('d',4)
      move('d','p.x>=238')
      move('s','p.y>=434')
      fight(0,'asa')
      move('w','p.y<=380')
      move('d','p.x>=330')
      shot('ari')
      signal('Ari')
      assert ev('p.bruma.lights===1')
      c.set_offline(True)
      assert a.reload().from_service_worker
      wait('last>0&&p.bruma.lights===1')
      move('d','p.x>=762')
      tap('Zel');tap('Voltar')
      move('d','p.x>=850')
      move('s','p.y>=431')
      fight(2,'ferrao')
      move('w','p.y<=382')
      move('a','p.x<=770')
      signal('Zel')
      wait("p.bruma.lights===3")
      shot('broche')
      a.reload()
      wait("last>0&&p.bruma.lights===3")
      tap('Zel')
      assert 'Broche das vigílias' in a.locator('#card').inner_text()
      assert 'Acender lampião' not in a.locator('#card').inner_text()
      tap('Voltar')
      assert ev('p.bruma.wins===3&&p.mill===2')
    assert not errors and ev('localStorage.elden48')==old
    print('OK',sys.argv[3:])
 finally:print(ev('[p.x,p.y,p.vale.zone,p.hp,$("use").textContent,valeFoes.map(e=>[e.name,e.x,e.y,e.hp])]'),errors[:2])
