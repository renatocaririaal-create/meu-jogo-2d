"""Poses isoladas de Bruma em Chromium móvel e som mono a 24 kHz."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'))
 for n in (66,67):
    base=next(f for f in (root.parent/('v'+str(n)),root.parent/('eryndor-v'+str(n))) if f.exists())
    a=b.new_page(viewport=dict(width=390,height=700),is_mobile=True,has_touch=True)
    a.set_content('<meta name=viewport content="width=device-width"><style>body{margin:0}</style><canvas id="map" width="390" height="700"></canvas>')
    def js(name):return (base/'src'/(name+'.js')).read_text()
    art=js('arte67') if n==67 else ''
    a.evaluate("""()=>{"""+js('graficos-base')+js('graficos-paisagem').split('function tuft')[0]+
      js('sentinelas')+art+"""
    const p={x:55,y:0,vale:{zone:4}},cream='#ffe5a2',ink='#292839',shade='#16364555';
    """+js("graficos-monstros").split("function slime")[0]+"""
    t=1.25;g=ctx;box(0,0,390,700,'#617c65');
    for(let j=0;j<4;j++)for(let id of [0,2]){
      const e={x:0,y:0,startX:0,startY:0,id,hp:j===3?50:100,max:100,name:id?'Ferrão':'Asa de Cinza',
       wind:j===1?.31:0,delay:1,radius:id?35:27,core:id?14:0,tx:id||j===1?66:0,ty:0,
       restUntil:j>1?t+1:0,openUntil:j===2?t+1:0,recoil:j===3?t-.06:-2,impact:j===2?t-.105:-2};
      const state=JSON.stringify(e);
      g.save();g.translate(64+id*96,131+j*174);g.scale(1.23,1.23);g.lineJoin='round';
      sentinelArt(e);g.restore();
      if(state!==JSON.stringify(e))throw Error('Mutação de pose');
    }}""")
    a.screenshot(path=f'/tmp/poses{n}.jpg',quality=93)
 for species in (0,2):
  for phase in ('warn','hit','miss','counter','mute'):
    result=a.evaluate("""async ([id,phase])=>{
      const mixer=new OfflineAudioContext(1,12000,24000),master=mixer.createGain(),p={mute:phase==='mute'};
      master.gain.value=.76;master.connect(mixer.destination);
    """+art+"""
      sentinelSound67({id},phase==='mute'?'warn':phase);
      const v=(await mixer.startRendering()).getChannelData(0);
      return [Math.max(...v.map(Math.abs)),Math.sqrt(v.reduce((s,x)=>s+x*x,0)/v.length)];
    }""",[species,phase])
    assert result[0]==0 if phase=='mute' else 0<result[0]<.5
    print(species,phase,*[round(v,4) for v in result])
