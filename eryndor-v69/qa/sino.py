"""Testes isolados de importação, juramento e onda do sino."""
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
import sys,json
url=sys.argv[1]
origin=urlsplit(url)
old=json.dumps(dict(q=4,lv=3,gold=142,hp=140,dead=[4],items={"Badalo de cristal":1}))
storage={"cookies":[],"origins":[{"origin":origin.scheme+"://"+origin.netloc,"localStorage":[{"name":"elden16","value":old}]}]}
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else None)
 for who in ['Mira','Luna']:
  c=b.new_context(viewport={"width":393,"height":852},storage_state=storage,has_touch=True)
  a=c.new_page()
  a.set_default_timeout(12000)
  errors=[]
  a.on("pageerror",lambda err:errors.append(str(err)))
  assert a.goto(url,timeout=45000).ok
  def tap(s):a.get_by_role("button",name=s,exact=True).tap()
  for s in ['Escutar','Abrir os olhos','Entrar em Elden','Mochila','Mundo','Crônicas de Elden','Decidir o destino do nome','Confiar em '+who,'Continuar']:tap(s)
  a.reload()
  assert a.evaluate("localStorage.elden16") == old
  assert a.evaluate("[p.gold,p.vow,max(),paused()]")==[142,who.lower(),155 if who=='Luna' else 140,False]
  assert a.evaluate("()=>{attack(true);return magic}")== (2.6 if who=='Mira' else 3)
  tap("Mochila")
  tap("Mundo");tap("Crônicas de Elden")
  assert not a.get_by_text("Decidir o destino do nome").count()
  tap("Rever abertura")
  tap("Pular abertura")
  assert a.evaluate("""()=>{
    const hp=p.hp,e={hp:40,life:100};
    bellPulse(e,.1,65);bellPulse(e,2,65);
    const danger=hp-p.hp;
    bellPulse({hp:40,life:100},2,20);
    return [danger,hp-p.hp]
  }""")==[22,22]
  assert not errors,errors
  print(who,'OK',flush=True)
  c.close()
