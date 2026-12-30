"""Percurso inverso a pé e indisponibilidade de armazenamento."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 c=b.new_context(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True)
 a=c.new_page()
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 a.set_default_timeout(50000)
 a.add_init_script("if(!localStorage.elden59&&!localStorage.elden60)localStorage.elden59=JSON.stringify({prologue:true,lv:20,hp:480,art:0,vale:{victories:15,ring:true,sun:true},ridge:{silk:true},pots:5,mill:2,time:9})")
 assert a.goto(sys.argv[1],timeout=60000).ok
 ev=a.evaluate
 key="localStorage.elden59"
 old=ev(key)
 wait=a.wait_for_function
 wait('last>0&&navigator.serviceWorker.controller')
 def tap(name):
    print(name,ev("[p.vale.zone,p.x,p.y]"))
    a.get_by_role('button',name=name,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    wait(f'!crossing&&p.vale.zone==={z}')
 def disk_fail():
    ev("""()=>{window.originalWrite=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){
          if(key==='elden60')throw new DOMException('Teste','QuotaExceededError');
          return originalWrite.call(this,key,value)
       }}""")
 def disk_ok():ev("()=>{Storage.prototype.setItem=originalWrite}")
 def check(stage,mask,won=False):
    state=ev('[p.archive60,!!p.guide60,p.hp,max(),p.vale.zone,p.x,p.y,saved]')
    print(stage,state)
    assert state[:4]==[mask,won,480+8*won,480+8*won]
    if stage!="Elden":
        disk=ev("JSON.parse(localStorage.elden60)")
        assert [disk["archive60"],disk["guide60"],disk["hp"]]==state[:3]
    assert ev(key)==old and not errors,errors
 def reopen(mask,won=False):
    c.set_offline(True)
    assert a.reload().from_service_worker
    wait("last>0")
    check("Retomada offline",mask,won)
 check("Elden",0)
 cross("s",7);move("s","p.y>=307");cross("d",1)
 move("d","p.x>=1460");tap("Templo Solar");wait("p.vale.zone===3")
 move("d","p.x>=505");move("s","p.y>=492")
 tap("Ler inscrição");disk_fail();tap("Copiar inscrição")
 assert ev("!saved")
 check("Falha Solar",0);disk_ok()
 tap("Ler inscrição");tap("Copiar inscrição");reopen(2)
 def reread():
    tap("Ler inscrição")
    card=a.locator("#card").inner_text()
    assert "Cópia guardada" in card and "Copiar inscrição" not in card,card
    tap("Voltar")
 reread()
 move("w","p.y<=344");move("a","p.x<=124");tap("Sair");wait("p.vale.zone===1")
 move("a","p.x<=1160");tap("Sena")
 assert "Sol, conferido" in a.locator("#card").inner_text()
 tap("Voltar")
 move("a","p.x<=524");tap("Cripta de Gelo");wait("p.vale.zone===2")
 move("d","p.x>=345");move("w","p.y<=166")
 tap("Ler inscrição");disk_fail();tap("Copiar inscrição")
 assert ev("!saved&&JSON.parse(localStorage.elden60).archive60===2")
 check("Falha Gelo",2);disk_ok()
 tap("Ler inscrição");tap("Copiar inscrição");reopen(3);reread()
 move("s","p.y>=342");move("a","p.x<=124");tap("Sair");wait("p.vale.zone===1")
 move("d","p.x>=1160");tap("Sena");tap("Reunir mapas");disk_fail();tap("Receber bússola")
 assert ev("!saved&&!JSON.parse(localStorage.elden60).guide60")
 check("Falha Sena",3);disk_ok()
 tap("Sena");tap("Reunir mapas");tap("Receber bússola")
 check("Prêmio",3,True);reopen(3,True)
 tap("Sena");tap("Rever mapas")
 card=a.locator("#card").inner_text()
 assert "Nélia" in card and "Receber bússola" not in card,card
 tap("Voltar")
 cross("a",7);move("a","p.x<=552");cross("w",0)
 check("Elden • fim",3,True)
 print("OK")
