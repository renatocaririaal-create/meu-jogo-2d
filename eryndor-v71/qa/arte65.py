"""Painel isolado, sem modificar a partida."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'))
 for n in (64,65):
    base=next(f for f in (root.parent/('v'+str(n)),root.parent/('eryndor-v'+str(n))) if f.exists())
    a=b.new_page(viewport=dict(width=390,height=690),is_mobile=True,has_touch=True)
    a.set_content('<meta name=viewport content="width=device-width"><style>body{margin:0}</style><canvas id="map" width="390" height="690"></canvas>')
    def js(name):return (base/'src'/(name+'.js')).read_text()
    art=js('arte65') if n==65 else ''
    body=js('serra-arte')
    a.evaluate("""()=>{"""+js('graficos-base')+js('graficos-paisagem').split('function tuft')[0]+
      body[body.index('function ridgeMonster'):body.index('function drawRidge')]+art+"""
    const p={x:55,y:0},cream='#ffe5a2',ink='#292839',shade='#16364555',ridgeNames=['','Bandido'];
    """+js("graficos-monstros").split("function slime")[0]+"""
    t=1.25;g=ctx;box(0,0,390,690,'#d6ab70');
    for(let j=0;j<8;j++){
      const spin=!!(j%2),row=j>>1;
      const w={id:4+j%2,x:spin?0:-36,y:0,hp:80,life:100,flash:row===3?.11:0,warn:row===1?(spin?1.05:.85)*.38:0,
         walking:!row,mark:{x:spin?0:42,y:0},start65:{x:-36,y:0},impact65:row===2?.16:0,open65:row===3?.5:0};
      if(!spin&&row>=2)w.x=42;
      const state=JSON.stringify(w);
      g.save();g.translate(97+195*(j%2),90+170*row);
      if(row===0||row===3){g.scale(1.95,1.95);g.translate(-w.x,22)}else g.scale(1.15,1.15);
      g.lineJoin='round';
      if(typeof bandit65==='function'){roadMark65(w);bandit65(w)}
      else{
        if(row===1){ellipse(0,0,27,27,'#da254455');ellipse(0,0,27*.62,27*.62,'#ff634b66')}
        ridgeMonster({...w,id:1,wind:0,phase:1});
      }
      g.restore();
      if(state!==JSON.stringify(w))throw Error('Mutação de pose');
    }}""")
    a.screenshot(path=f'/tmp/bando{n}.jpg',quality=93)
 for phase in ('warn','spin','hit','miss','counter','mute'):
    result=a.evaluate("""async phase=>{
      const mixer=new OfflineAudioContext(1,9600,24000),master=mixer.createGain(),p={mute:phase==='mute'};
      master.gain.value=.76;master.connect(mixer.destination);
    """+art+"""
      roadSound65({id:phase==='spin'?5:4},phase==='spin'?'warn':phase);
      const v=(await mixer.startRendering()).getChannelData(0);
      return [Math.max(...v.map(Math.abs)),Math.sqrt(v.reduce((s,x)=>s+x*x,0)/v.length)];
    }""",phase)
    assert result[0]==0 if phase=='mute' else 0<result[0]<.5
    print(phase,*[round(v,4) for v in result])
