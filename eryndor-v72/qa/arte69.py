"""Prova isolada do autômato em Chromium, com PCM mono renderizado offline."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,shutil
src=Path(__file__).resolve().parents[1]/'src'
art=(src/'arte69.js').read_text()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or ('/tmp/chromium' if Path('/tmp/chromium').exists() else shutil.which('chromium')))
 a=b.new_page(viewport=dict(width=900,height=460))
 a.set_content('<style>body{margin:0}</style><canvas width="900" height="460"></canvas>')
 a.evaluate("""()=>{
 const g=document.querySelector('canvas').getContext('2d'),p={vale:{zone:10}};
 let drill69=null;
 """+(src/'graficos-paisagem.js').read_text().split('function tuft')[0]+art+"""
 drawDrill69();
 for(let i=0;i<6;i++){
   const j=i%3,x=i%3*300,y=i<3?0:230;
   g.save();g.translate(x,y);g.fillStyle='#737492';g.fillRect(0,0,300,230);
   g.translate(-600,-200);
   drill69={phase:['warn','strike','open'][j],kind:i<3?'line':'ring',progress:[.78,.42,.35][j],x:750,y:315};
   const s=JSON.stringify(drill69);
   drawDrill69();
   if(s!==JSON.stringify(drill69))throw Error('mutação');
   g.restore();
   const edge=j===2?68:i<3?40:96;
   const r=dy=>g.getImageData(x+150,y+115+dy,1,1).data[0];
   if(r(edge+4)!==115||r(edge-4)===115)throw Error('raio '+i);
 }
 }""")
 a.screenshot(path='/tmp/arte69.png')
 for kind in ('line','ring'):
  for phase in ('warn','strike','open','mute'):
   result=a.evaluate("""async ([kind,phase])=>{
   const mixer=new OfflineAudioContext(1,24000,48000),master=mixer.createGain(),p={mute:phase==='mute'};
   master.gain.value=.76;master.connect(mixer.destination);
   """+art+"""
   soundDrill69(p.mute?'warn':phase,kind);
   const v=(await mixer.startRendering()).getChannelData(0);
   return [Math.max(...v.map(Math.abs)),Math.sqrt(v.reduce((s,x)=>s+x*x,0)/v.length)];
   }""",[kind,phase])
   assert result==[0,0] if phase=='mute' else 0<result[1]<result[0]<.5
   print(kind,phase,*[round(v,4) for v in result])
 b.close()
