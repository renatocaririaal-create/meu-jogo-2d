"""Duas partidas migradas da V0.19. Todos os deslocamentos usam as teclas."""
from playwright.sync_api import sync_playwright,expect
import sys,json
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2])
 for vow in sys.argv[3:] or ["luna","mira"]:
  south=vow=="luna"
  c=b.new_context(viewport=dict(width=852 if south else 393,height=393 if south else 852),has_touch=True)
  a=c.new_page()
  errors=[]
  a.on("pageerror",lambda e:errors.append(str(e)))
  old=json.dumps(dict(q=4,prologue=True,vow=vow,echo=south,party=south,lv=6,hp=200,blade=2,maxBlade=2,armor=2,maxArmor=2,hunt=3,caveQuest=3,dead=[4]))
  a.add_init_script("if(!localStorage.elden19)localStorage.elden19="+json.dumps(old))
  a.set_default_timeout(26000)
  a.goto(sys.argv[1])
  ev=a.evaluate
  def tap(s):a.get_by_role("button",name=s,exact=True).tap()
  def walk(k,goal):
   a.keyboard.down(k)
   try:a.wait_for_function(goal)
   finally:a.keyboard.up(k)
  def fight(k,goal):
   a.keyboard.down("Space")
   try:walk(k,goal)
   finally:a.keyboard.up("Space")
  try:
   a.wait_for_function("offline==='Offline pronto'")
   assert ev('p.ribbon===0')
   power=ev('spellDamage()')
   walk('d','p.x>=623')
   if not south:
    tap("Ouvir o eco");tap("Guardar a fita")
   tap("Chamar Luna");tap("Procurar a mensagem")
   fight("d","p.x>=815" if south else "p.x>=1088")
   fight("s" if south else "w","p.y>=410" if south else "p.y<=286")
   tap("Abrir o ninho" if south else "Ler o lacre")
   tap("Memorizar o ritmo")
   print(vow,"pista OK",flush=True)
   c.set_offline(True)
   assert a.reload().from_service_worker
   assert ev('p.ribbon===2')
   fight("w" if south else "s","p.y<=347" if south else "p.y>=343")
   fight("d","p.x>=1117")
   tap("Bater na pedra")
   one,two="Uma batida","Duas batidas"
   tap(one if south else two)
   expect(a.locator("#card")).to_contain_text("Recomece")
   for k in ([two,one,two] if south else [one,two,one]):tap(k)
   tap("Levar a resposta")
   fight("a","p.x<=627")
   tap("Entregar a fita")
   ev("""()=>{const btn=$('card').querySelector('button');btn.click();btn.click()}""")
   assert a.reload().from_service_worker
   assert ev('p.ribbon===4 && quantity("Laço de Nilo")===1 && !ribbonTarget()')
   assert ev('localStorage.elden19')==old
   assert ev('spellDamage()')==power+(0 if south else 4)
   tap("Mochila")
   expect(a.locator("#card")).to_contain_text("Laço de Nilo")
   assert ev('card.scrollWidth<=card.clientWidth+1')
   if south:assert ev("()=>{p.hp=20;aid=0;followCompanion(.01);return p.hp}") == 40
   assert not errors,errors
   print(vow,"enigma, recompensa única, efeito e recarga offline OK",flush=True)
  except Exception:
   print(errors,ev('[p.x,p.y,p.hp,p.ribbon,p.vow,$("use").textContent]'),flush=True)
   raise
  c.close()
 b.close()
