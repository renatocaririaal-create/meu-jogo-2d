"""Defesa, contra-ataque, estilos, projéteis, chefes e controles por toque."""
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=393,height=760),has_touch=True)
    page.set_default_timeout(18000)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    page.wait_for_function("last>0&&navigator.serviceWorker.controller")
    ev=page.evaluate
    def tap(s):page.get_by_role('button',name=s,exact=True).tap()
    def check(label,s):
        assert ev('()=>{'+s+'}'),label
        print(label,'OK',flush=True)
    for width,height in [(852,393),(393,760),(320,568)]:
        page.set_viewport_size(dict(width=width,height=height))
        page.wait_for_timeout(125)
        check('controles',"""let r=$('guard').getBoundingClientRect();return ['hit','dash','spell','stick'].every(id=>{
          const a=$(id).getBoundingClientRect();return r.right<=a.left||r.left>=a.right||r.top>=a.bottom||r.bottom<=a.top})""")
    page.set_viewport_size(dict(width=393,height=760))
    tap("Defender")
    assert ev("guardStart>0")
    for i,name in enumerate(["Espada","Adagas","Arco","Cajado"]):
        tap("Mochila");tap("Herói");tap("Artes de combate")
        if i==1:page.screenshot(path="/tmp/arts16.png")
        page.get_by_text(name+" · alcance",exact=False).last.tap()
        assert ev("p.art")==i
        ev("cd=0;projectile=null")
        tap(name)
        assert ev("swing.art")==i
        page.screenshot(path=f"/tmp/arts16-{i}.png")
    page.context.set_offline(True);page.reload();page.wait_for_function("last>0")
    assert ev('p.art===3')
    ev("window.requestAnimationFrame=()=>{}")
    page.wait_for_timeout(300)
    check("defesa e contra-ataque",'''p.art=0;const rnd=Math.random;Math.random=()=>.99;
      p.x=735;p.y=343;const a=enemies[0];Object.assign(a,{x:759,y:343,hp:500,life:500,cd:20});
      enemies[1].x=953;chain=0;cd=0;t+=2;attack(false);const base=strike.damage;
      t+=2;blockNow();t+=.1;if(incoming(50)!==0)return false;
      a.x=759;attack(false);const bonus=strike.damage;
      t+=2;cd=0;a.x=759;attack(false);Math.random=rnd;
      return bonus===Math.round(base*1.8)&&strike.damage===base&&counterEnd<t;''')
    check("bloqueio parcial e esquiva",'''t+=2;blockNow();t+=.34;if(incoming(50)!==15)return false;
      t+=.5;if(incoming(50)!==50)return false;dashTime=.15;const n=incoming(50);dashTime=0;return n===0''')
    check("adagas",'''p.art=1;t+=2;cd=0;let a=enemies[0];a.x=p.x+40;
      const hp=a.hp;attack(false);if(a.hp!==hp||cd>=.3)return false;
      a.x=p.x+20;t+=.25;cd=0;attack(false);return a.hp<hp''')
    check("flecha e área",'''const [a,b]=enemies;
      // A mira escolhe o mais próximo. Isole os dois alvos de feras em patrulha.
      for(const w of localBeasts())w.hp=0;
      for(const e of enemies.slice(2))e.x=p.x+240;
      a.x=p.x+105;b.x=a.x+10;b.y=a.y=p.y;b.hp=500;
      const hp=a.hp;cd=0;p.art=2;attack(false);
      if(a.hp!==hp||!projectile||swing.target!==a)return false;
      t+=.6;tickShot();if(a.hp>=hp||b.hp!==500)return false;
      const remain=a.hp;cd=0;p.art=3;attack(false);t+=.6;tickShot();
      return b.hp<500&&a.hp<remain&&finishes.some(o=>o.burst)''')
    check("desvio e ataque especial",'''valeMove(8,199,425);for(const w of localBeasts())w.hp=0;p.art=2;cd=0;
      const a=valeFoes[0],dragon=valeFoes[5];valeFoes=[a,dragon];attack(false);
      for(let j=0;j<4;j++){t+=.05;ridgeAI(a,.05)}
      t+=.4;tickShot();if(a.hp!==a.life||!a.evadeAt)return false;
      p.x=dragon.x-45;p.y=dragon.y;dragon.hp=dragon.life*.4;dragon.turn=1;dragon.wait=0;
      ridgeAI(dragon,.01);if(dragon.flames.length!==2)return false;
      const hp=p.hp;p.x=dragon.flames[1].x;ridgeAI(dragon,.9);return p.hp<hp''')
    check("travessia cancela tiro",'''cd=0;p.art=3;attack(false);depart(7,550,200,"Estradas");return projectile===null''')
    assert not errors,errors
    b.close()
