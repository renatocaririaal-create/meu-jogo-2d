"""Teste de renderização isolada em celular, pico de impacto sem o aviso legado."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=sys.argv[1])
 for n in (58,59):
  f=Path('src') if n==59 else Path('../eryndor-v58/src')
  if not f.is_dir():f=Path('../v58/src')
  a=b.new_page(viewport=dict(width=393,height=1264),is_mobile=True,has_touch=True)
  a.on("pageerror",lambda e:print(e))
  a.set_content('<meta name=viewport content="width=device-width"><style>body{margin:0}</style><canvas width=393 height=1264></canvas>')
  code=(f/'graficos-paisagem.js').read_text().split('function shape')[0]+'function shape'+(f/'graficos-paisagem.js').read_text().split('function shape')[1].split('\n}')[0]+'\n}'
  code+='function drawCaveWolf'+(f/'caverna-combate.js').read_text().split('function drawCrystalGolem')[0].split('function drawCaveWolf')[1]
  code+=(f/'passos.js').read_text()
  code+=(f/'companhia-arte.js').read_text().split('function wildlife')[0]
  code+=(f/'graficos-monstros.js').read_text().split('function slime')[0]
  if n==59:code+=(f/'arte59.js').read_text()
  a.add_script_tag(content=code+"""
  const g=document.querySelector('canvas').getContext('2d'),p={x:138,y:60,vale:{zone:6},company:{heroes:[],fronts:[]},expedition:{}},ink='#28243a',cream='#fff4ca',box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
  let t=0,mixer,master;
  const territories={6:1},wildlife=()=>{},hookGoblin=()=>false,oakOrc=()=>false,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const wolf={x:97,y:60,hp:80,life:100,walking:true,zone:6,kind:-1,id:2,faceX:138,mark:{x:138,y:60}},localBeasts=()=>[wolf];
  box(0,0,393,1264,'#639556')
  """)
  peaks=a.evaluate("""async()=>{
  let peaks=[],i=0;
  for(let [warn,wait] of [[0,.5],[.32,0],[.12,0],[0,1.24],[.12,0],[0,1.24],[.12,0],[0,1.24]]){
   p.mute=i===5;t+=.16;mixer=new OfflineAudioContext(1,18000,24000);master=mixer.createGain();master.gain.value=.76;master.connect(mixer.destination);prepareActions()
   Object.assign(wolf,{id:i>=4?0:2,pineLand:i===3||i===5||i===7?.14:0,pineOpen:i===3?.7:0,warn,wait,x:i===3||i===5||i===7?138:97,flash:i===4?.1:0,walking:i===0})
   g.save();g.translate(-26,i*158-18);g.scale(2,2);
   let list=[];drawCompany(list);list.forEach(s=>s.draw());g.restore()
   let out=await mixer.startRendering()
   peaks.push(Math.max(...out.getChannelData(0).map(Math.abs)).toFixed(4));i++
  }
  return peaks}""")
  print(n,peaks)
  assert [i for i,v in enumerate(peaks) if float(v)]==([] if n==58 else [3,7])
  assert max(map(float,peaks))<1
  a.screenshot(path='/tmp/lobo'+str(n)+'.png')
