"""Folha de poses em escala fixa e áudio mono isolado."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'))
 for n in (65,66):
    base=next(f for f in (root.parent/('v'+str(n)),root.parent/('eryndor-v'+str(n))) if f.exists())
    a=b.new_page(viewport=dict(width=390,height=700),is_mobile=True,has_touch=True)
    a.set_content('<meta name=viewport content="width=device-width"><style>body{margin:0}</style><canvas id="map" width="390" height="700"></canvas>')
    def js(name):return (base/'src'/(name+'.js')).read_text()
    art=js('arte66') if n==66 else ''
    body=js('resina')
    a.evaluate("""()=>{"""+js('graficos-base')+js('graficos-paisagem').split('function tuft')[0]+
      body[body.index('function drawTuskMark'):]+art+"""
    const p={x:55,y:0},cream='#ffe5a2',ink='#292839',shade='#16364555';
    """+js("graficos-monstros").split("function slime")[0]+"""
    t=1.25;g=ctx;box(0,0,390,700,'#9db76c');
    for(let j=0;j<4;j++){
      const w={x:j===1?0:j===2?84:55,y:0,hp:j===3?50:100,life:100,phase:['buscar','mira','corrida','rachou'][j],walking:!j,
       wait:.4,duration:1,dx:1,dy:0,length:146,start:{x:0,y:0},hit:-2,face:1,impact:j===3?t-.175:-2,crash:true};
      const state=JSON.stringify(w);
      g.save();g.translate(84,123+j*174);g.scale(1.55,1.55);g.lineJoin='round';
      drawTuskMark(w);drawTusk(w);g.restore();
      if(state!==JSON.stringify(w))throw Error('Mutação de pose');
    }}""")
    a.screenshot(path=f'/tmp/guardiao{n}.jpg',quality=93)
 for phase in ('mira','corrida','rachou','mute'):
    result=a.evaluate("""async phase=>{
      const mixer=new OfflineAudioContext(1,12000,24000),master=mixer.createGain(),p={mute:phase==='mute'};
      master.gain.value=.76;master.connect(mixer.destination);
    """+art+"""
      tuskSound66(phase==='mute'?'mira':phase);
      const v=(await mixer.startRendering()).getChannelData(0);
      return [Math.max(...v.map(Math.abs)),Math.sqrt(v.reduce((s,x)=>s+x*x,0)/v.length)];
    }""",phase)
    assert result[0]==0 if phase=='mute' else 0<result[0]<.5
    print(phase,*[round(v,4) for v in result])
