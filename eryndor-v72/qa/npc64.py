"""Comparação de Dina a partir da praça. Montagem feita numa cópia temporária."""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
base=next(f for f in [root.parent/'v63',root.parent/'eryndor-v63'] if f.exists())
with TemporaryDirectory() as tmp,sync_playwright() as w:
 target=Path(tmp)
 src=target/'src'
 shutil.copytree(root/'src',src)
 shutil.copy(root/'montar.py',target)
 for name in ['temas.js','efeitos.js']:shutil.copy(root/name,target)
 order=src/'ordem.txt';s=order.read_text()
 order.write_text(s.replace('inicio.js',''.join(n.name+'\n' for n in src.glob('*.js') if n.name not in s.splitlines())+'inicio.js'))
 subprocess.run(['python',str(target/'montar.py')],check=True)
 b=w.chromium.launch(executable_path='/tmp/chromium')
 for ver,folder in [(63,base),(64,target)]:
  a=b.new_page(viewport=dict(width=360,height=740),has_touch=True,is_mobile=True,service_workers='block')
  errors=[];a.on('pageerror',lambda e:errors.append(str(e)))
  a.add_init_script("localStorage.elden62=JSON.stringify({prologue:true,time:9,q:4,caveQuest:3,beacon:true,channel:3,signal64:3})")
  a.route('http://localhost/**',lambda r:r.fulfill(path=folder/'index.html') if r.request.url.endswith('/') else r.fulfill(path=folder/r.request.url.split('/')[-1]) if r.request.url.endswith('.js') else r.abort())
  a.goto('http://localhost/')
  def move(cond):
   a.keyboard.down('a')
   try:a.wait_for_function(cond,timeout=30000)
   finally:a.keyboard.up('a')
  def tap(name):a.get_by_role('button',name=name,exact=True).tap(timeout=5000)
  move("p.x<64");tap("Costa de Lúmen");move("p.x<=492")
  a.screenshot(path='/tmp/dina'+str(ver)+'.jpg',quality=87)
  tap('Barca para Âmbar')
  assert ('desenhei' in a.locator('#card').inner_text().lower())==(ver==64)
  tap("Viajar para Âmbar");a.wait_for_function("!crossing&&p.harbor")
  move("p.x<163");tap("Falar • Inês")
  assert ('três sinais' in a.locator('#card').inner_text())==(ver==64)
  a.screenshot(path='/tmp/ines'+str(ver)+'.jpg',quality=87)
  assert not errors,errors
  print(ver,'OK barca e Inês')
