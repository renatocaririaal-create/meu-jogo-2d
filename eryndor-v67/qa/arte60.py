from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=sys.argv[1])
 for n in (59,60):
  f=Path('src') if n==60 else Path('../eryndor-v59/src')
  if not f.is_dir(): f=Path('../v59/src')
  a=b.new_page(viewport=dict(width=393,height=896),is_mobile=True,has_touch=True)
  a.set_content('<meta name=viewport content="width=device-width"><style>body{margin:0}</style><canvas width=393 height=896></canvas>')
  code=(f/'graficos-paisagem.js').read_text().split('function shape')[0]+'function shape'+(f/'graficos-paisagem.js').read_text().split('function shape')[1].split('\n}')[0]+'\n}'
  code+=(f/'passos.js').read_text()
  code+=(f/'coroas.js').read_text()
  if n==60:code+=(f/'arte60.js').read_text()
  else: code+='\nfunction impactSound60(ice){playAction(7,ice?.7:1.3,.55)}'
  a.add_script_tag(content=code+"""
  const g=document.querySelector('canvas').getContext('2d'),p={x:138,y:60,vale:{zone:2}},ink='#28243a',cream='#fff4ca',shade='#11132688',tag=()=>{},box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
  let t=0,mixer,master;
  """)
  peaks=a.evaluate("""async()=>{
   let peaks=[]
   for(let i=0;i<8;i++){
    t=2+i*.19
    for(let j=0;j<2;j++){
     g.save();g.translate(j*197,i*112)
     box(0,0,196,111,j?'#55343d':'#29465c');g.beginPath();g.rect(0,0,196,111);g.clip()
     const wind=[0,.8,.4,.08,0,0,0,0][i],impact=i>=4?t-(i-4)*.17:0
     crownArt({x:98,y:94,id:j?3:1,hp:70,max:100,wind,impact,open:i>=5?t+.7:0,hurt:i===6?t:0,pattern:j?'split':'ring',trial:true,tx:98,ty:94,delay:1})
     g.restore()
    }
   }
   for(let i=0;i<4;i++){
    p.mute=i>1;mixer=new OfflineAudioContext(1,18000,24000);master=mixer.createGain();master.gain.value=.76;master.connect(mixer.destination);prepareActions()
    impactSound60(i%2===0)
    let out=await mixer.startRendering()
    peaks.push(Math.max(...out.getChannelData(0).map(Math.abs)).toFixed(4))
   }
   return peaks}""")
  print(n,peaks)
  assert [i for i,v in enumerate(peaks) if float(v)]==[0,1]
  assert max(map(float,peaks))<1
  a.screenshot(path='/tmp/coroa'+str(n)+'.png')
