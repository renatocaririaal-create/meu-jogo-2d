"""Poses isoladas de aranhas em Chromium móvel e som mono a 24 kHz."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'))
 for n in (67,68):
    base=next(f for f in (root.parent/('v'+str(n)),root.parent/('eryndor-v'+str(n))) if f.exists())
    a=b.new_page(viewport=dict(width=390,height=700),is_mobile=True,has_touch=True)
    a.set_content('<meta name=viewport content="width=device-width"><style>body{margin:0}</style><canvas id="map" width="390" height="700"></canvas>')
    def js(name):return (base/'src'/(name+'.js')).read_text()
    art=js('arte68') if n==68 else ''
    a.evaluate("""()=>{"""+js('graficos-base')+js('graficos-paisagem').split('function tuft')[0]+
      js('fios')+art+"""
    const p={x:55,y:0,vale:{zone:4}},cream='#ffe5a2',ink='#292839',shade='#16364555';
    """+js("graficos-monstros").split("function slime")[0]+"""
    t=1.25;g=ctx;box(0,0,390,700,'#39415d');
    for(let j=0;j<5;j++)for(let matron of [0,1]){
      const e={matron,x:0,y:0,walking:j===0,wind:j===1?.14:0,delay:.84,impact:j===2?t-.07:-2,stun:j===3?1:0,flash:j===4?.13:0};
      const state=JSON.stringify(e);
      g.save();g.translate(97+matron*195,96+j*140);g.scale(1.8,1.8);g.lineJoin='round';
      spiderSkin(e);g.restore();
      if(state!==JSON.stringify(e))throw Error('Mutação de pose');
    }}""")
    a.screenshot(path=f'/tmp/poses{n}.jpg',quality=93)
 for species in (0,1):
  for phase in ('warn','hit','miss','mute'):
    result=a.evaluate("""async ([id,phase])=>{
      const mixer=new OfflineAudioContext(1,12000,24000),master=mixer.createGain(),p={mute:phase==='mute'};
      master.gain.value=.76;master.connect(mixer.destination);
    """+art+"""
      spiderSound68({matron:id},phase==='mute'?'warn':phase);
      const v=(await mixer.startRendering()).getChannelData(0);
      return [Math.max(...v.map(Math.abs)),Math.sqrt(v.reduce((s,x)=>s+x*x,0)/v.length)];
    }""",[species,phase])
    assert result[0]==0 if phase=='mute' else 0<result[0]<.5
    print(species,phase,*[round(v,4) for v in result])
 a.evaluate("""()=>{"""+js('graficos-base')+js('graficos-paisagem').split('function tuft')[0]+art+"""
   g=ctx;box(0,0,390,700,"#39415d");
   for(const [pattern68,radius,inner68,y] of [['web',34,0,96],['bite',50,0,255],['ring',108,40,485]]){
     const e={pattern68,radius,inner68,mark:{x:195,y},x:pattern68==='web'?110:195,y,wind:.3,delay:1};
     const state=JSON.stringify(e);
     spiderMark68(e);
     if(state!==JSON.stringify(e))throw Error('Mutação da mira');
     const rgb=x=>g.getImageData(195+x,y,1,1).data;
     if(rgb(radius+4)[0]!==57)throw Error('Marca fora do limite');
     if(inner68&&(rgb(20)[1]<=rgb(20)[0]||rgb(65)[1]>=rgb(65)[0]))throw Error('Anel invertido');
   }
 }""")
 a.screenshot(path='/tmp/marcas68.jpg',quality=94)
