"""Caminha da praça até a ponte em três perfis, sem regravar a montagem."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
# Monte só em cópia temporária para incluir a revisão da interface.
from tempfile import TemporaryDirectory
import shutil,subprocess
with TemporaryDirectory() as d:
 w=Path(d)
 shutil.copytree(root/'src',w/'src')
 for f in ['montar.py','efeitos.js','temas.js']:shutil.copy(root/f,w/f)
 subprocess.run(['python','montar.py'],cwd=w,check=True)
 html=(w/'index.html').read_text()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium')
 for q,action in [(1,'Ouvir o eco'),(3,'Nós de Luna'),(4,'Chamar Luna')]:
  a=b.new_page(viewport=dict(width=393,height=740),is_mobile=True,has_touch=True,service_workers='block')
  errors=[]
  a.on("pageerror",lambda e:errors.append(str(e)))
  data=dict(q=q,prologue=True,time=9,party=True,echo=q!=1,vow='luna' if q==4 else '',dead=[] if q==1 else [4])
  a.add_init_script('localStorage.elden62=JSON.stringify('+json.dumps(data)+')')
  a.route('http://localhost/**',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.url.endswith('/') else r.fulfill(path=root/r.request.url.split('/')[-1]) if r.request.url.endswith('.js') else r.abort())
  a.goto('http://localhost/')
  a.wait_for_function('last>0')
  def walk(target):
   a.keyboard.down('d')
   try:a.wait_for_function('p.x>='+str(target),timeout=18000)
   finally:a.keyboard.up('d')
  walk(620)
  assert a.locator('#use').inner_text()==action
  a.screenshot(path='/tmp/hud63-'+str(q)+'.jpg',quality=88)
  print(q,a.locator('#task').inner_text(),errors)
  if q==1:
   walk(696)
   assert 'Atravesse' not in a.locator('#task').inner_text()
   assert '0/3' in a.locator('#task').inner_text()
  if q==3:assert 'Nó opcional · Volte' in a.locator('#task').inner_text()
  assert not errors
  a.close()
