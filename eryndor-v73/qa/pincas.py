"""python qa/pincas.py /tmp/chromium, na pasta da versão. Quadros isolados e picos na saída do master."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[1])
 for name in ['../eryndor-v57' if Path('../eryndor-v57').is_dir() else '../v57','.']:
  f=Path(name)/'src'
  if not f.is_dir(): continue
  a=b.new_page(viewport=dict(width=393,height=930),is_mobile=True,has_touch=True)
  a.set_content('<meta name=viewport content="width=device-width"><style>body{margin:0}</style><canvas width=393 height=930></canvas>')
  code=(f/'graficos-paisagem.js').read_text().split('function shape')[0]+'function shape'+(f/'graficos-paisagem.js').read_text().split('function shape')[1].split('\n}')[0]+'\n}'
  code+=(f/'graficos-monstros.js').read_text().split('function slime')[0]+(f/'passos.js').read_text()
  if (f/'som58.js').exists():code+=(f/'som58.js').read_text()
  if (f/'arte70.js').exists():code+=(f/'arte70.js').read_text()
  code+=(f/'porto-arte.js').read_text()
  a.add_script_tag(content=code+"""
  const g=document.querySelector('canvas').getContext('2d'),p={x:120},ink='#28243a',cream='#fff4ca',shade='#58263855',box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
  let crab={x:947,y:105,hp:88,life:100,ty:130,wait:0,flash:0},t=0,mixer,master;
  box(0,0,393,930,'#eac088')
  """)
  print(name,a.evaluate("""async()=>{
  let peaks=[],i=0;
  for(let [turn,warn,wait] of [[0,0,.5],[0,.18,0],[1,0,.77],[1,.18,0],[2,0,.77],[2,.18,0]]){
   p.mute=i===5;t+=.12;mixer=new OfflineAudioContext(1,18000,24000);master=mixer.createGain();master.gain.value=.76;master.connect(mixer.destination);prepareActions()
   Object.assign(crab,{turn,warn,wait})
   g.save();g.translate(-750,i*185);drawCrab();g.restore()
   g.save();g.translate(-750,i*185);if(i===5)drawCrab();g.restore();
   let out=await mixer.startRendering()
   peaks.push(Math.max(...out.getChannelData(0).map(Math.abs)).toFixed(4));i++
  }
  return peaks}"""))
  a.screenshot(path='/tmp/casco'+('57' if name!='.' else '70')+'.png')
