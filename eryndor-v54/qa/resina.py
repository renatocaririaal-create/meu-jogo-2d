"""Elden → Pinheiros → Elden, só comandos de jogo. Entrega offline."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(15000)
 a.add_init_script("if(!localStorage.elden50)localStorage.elden50=JSON.stringify({prologue:true,lv:20,grove:3,hp:480,channel:3,pots:3,gold:56,party:true,time:9})")
 assert a.goto(sys.argv[1],timeout=50000).ok
 ev=a.evaluate
 old=ev('localStorage.elden50')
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
    a.screenshot(path='/tmp/'+name+'.png')
 wait=a.wait_for_function
 try:
    assert ev("p.lv===20&&p.party&&p.grove===3&&p.channel===3")
    cross("s",7)
    move("s","p.y>=585")
    cross("a",6)
    shot("entrada")
    move("a","p.x<=903")
    tap("Santuário");tap("Acender pedra")
    move("s","p.y>=611")
    move("a","p.x<=704")
    shot("trilha")
    tap("Pegadas partidas");tap("Libertar o javali")
    wait("tusk?.phase==='mira'&&tusk.crash")
    shot("investida")
    move("w","p.y<=561")
    wait("tusk?.phase==='rachou'")
    shot("impacto")
    move("s","p.y>=609")
    a.keyboard.down("Space")
    try:wait("p.watch.resin===1")
    finally:a.keyboard.up("Space")
    shot("livre")
    c.set_offline(True);a.reload()
    wait("last>0&&p.watch.resin===1")
    move("d","p.x>=898")
    move("w","p.y<=480")
    tap("Devolver casca");tap("Guardar pinha");tap("Voltar")
    assert ev("p.watch.marks===2&&resinWon()")
    a.reload()
    wait("last>0&&resinWon()")
    tap("Santuário")
    assert not a.get_by_text("Guardar pinha").count()
    cross("d",7)
    move("d","p.x>=549")
    cross("w",0)
    move("w","p.y<=467")
    tap("Mochila");tap("Grupo");tap("Raposa espiritual")
    assert "+12 de dano" in a.locator("#card").inner_text() and "até 16" in a.locator("#card").inner_text()
    shot("pinha")
    assert old==ev("localStorage.elden50") and ev("JSON.parse(localStorage.elden54).watch.resin===2&&p.channel===3")
    # Teste isolado do bônus após finalizar a caminhada.
    assert ev("""()=>{const old=[p.foxMode,p.foxHits,p.foxWard];try{
      p.foxHits=3;p.foxMode="sun";if(foxCharge()!==12)return false;
      p.foxHits=3;p.foxMode="moon";foxCharge();return foxAbsorb(20)===4&&foxAbsorb(20)===20
    }finally{[p.foxMode,p.foxHits,p.foxWard]=old}}""")
    assert not errors,errors
    print("OK • migração, trilha, investida, entrega offline e retorno")
 except Exception:
    shot("falha")
    print(ev("[$('use').textContent,!!crossing,tusk]"))
    raise
