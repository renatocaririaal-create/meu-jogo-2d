"""Verificação da ficha com perfis artificiais. Sem deslocamento."""
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium')
 for n in (0,1,2):
  a=b.new_page(is_mobile=True,has_touch=True,viewport=dict(width=320,height=568))
  a.add_init_script("localStorage.elden66=JSON.stringify({prologue:true,watch:{resin:2},maxBlade:2,maxArmor:2,temper66:"+str(n)+"})")
  a.goto(sys.argv[1]);a.wait_for_function('last>0')
  a.locator('#bag').tap();a.get_by_role('button',name="Equipamento",exact=True).tap()
  a.locator("#outfit").wait_for()
  assert ['Rui','Avanço','Aparo'][n] in a.locator("#card").inner_text()
  print(n,a.evaluate('[card.scrollWidth,card.clientWidth,card.scrollHeight,card.clientHeight]'),flush=True)
  assert a.evaluate("card.scrollWidth<=card.clientWidth+1")
  a.screenshot(path='/tmp/ficha66'+str(n)+'.jpg',quality=88)
  a.get_by_role('button',name="Voltar",exact=True).tap()
  a.close()
