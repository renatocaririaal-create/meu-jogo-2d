"""Compare a camada ambiental no mesmo terreno, sem teleportar nem modificar o arquivo base."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]
old=Path(sys.argv[1] if len(sys.argv)>1 else next(p for p in [root.parent/'v62',root.parent/'eryndor-v62'] if p.exists())).resolve()
base=(old/'index.html').read_text()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium')
 for variant in ('antes','depois','integrado'):
  a=b.new_page(viewport=dict(width=393,height=740),is_mobile=True,has_touch=True,service_workers='block')
  errors=[]
  a.on("pageerror",lambda e:errors.append(str(e)))
  a.add_init_script("localStorage.elden62=JSON.stringify({prologue:true,time:9})")
  folder=root if variant=='integrado' else old
  html=(folder/'index.html').read_text() if variant=='integrado' else base
  if variant=='depois':
   html=html.replace('function drawBridge58()', (root/'src/mundo63.js').read_text()+'\nfunction drawBridge58()')
   gate="if(X<740&&X+vw>538)drawBridge58();"
   assert html.count(gate)==1
   html=html.replace(gate,"if(X<850&&X+vw>485)drawCrossing63();\n    "+gate)
  if variant!='antes':
   assert html.index('drawCrossing63();')<html.index('drawBridge58();')
  a.route('http://localhost/**',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.url.endswith('/') else r.fulfill(path=folder/r.request.url.split('/')[-1]) if r.request.url.endswith('.js') else r.abort())
  a.goto('http://localhost/')
  a.wait_for_function('last>0')
  result=a.evaluate("""()=>{let tests=0,bad=[];for(let y=320;y<=366;y++)for(let x=555;x<=685;x++){
    tests++;if(free(x,y)!==(Math.abs(x-river(y))>48||(y>=321&&y<=365)))bad.push([x,y])}return [tests,bad.length,bad[0]]}""")
  print(variant,result,errors)
  def walk(key,target):
   a.keyboard.down(key)
   try:a.wait_for_function(target,timeout=15000)
   finally:a.keyboard.up(key)
  walk('d','p.x>=620')
  a.screenshot(path='/tmp/mundo63-'+variant+'.jpg',quality=90)
  walk('d','p.x>=720')
  walk('a','p.x<=520')
  assert not errors and not result[1],errors
  a.close()
