"""Folhas e amostras isoladas. Não injeta posição na partida."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'))
 for n in (63,64):
    base=next(f for f in (root.parent/('v'+str(n)),root.parent/('eryndor-v'+str(n))) if f.exists())
    a=b.new_page(viewport=dict(width=390,height=690),is_mobile=True,has_touch=True)
    a.set_content('<meta name=viewport content="width=device-width"><style>body{margin:0}</style><canvas id="map" width="390" height="690"></canvas>')
    def js(name):return (base/'src'/(name+'.js')).read_text()
    art=js('arte64') if n==64 else ''
    body=js("caverna-combate")
    a.evaluate("""()=>{"""+js('graficos-base')+js('graficos-paisagem').split('function tuft')[0]+
        js('graficos-monstros').split('function slime')[0]+body[body.index('function drawCaveEnemies'):]+art+"""
    const p={x:0,y:200},cream='#fffdd9',ink='#121829',caveEnemies=[];
    t=1.25;g=ctx;box(0,0,390,690,'#292943');
    for(let j=0;j<8;j++){
      const ring=j===3&&!!window.newArt;
      const e={id:3,boss:true,x:0,y:0,hp:j<2?285:120,life:285,awake:j>=2,
        flash:j===6?.11:0,warn:j===1?.22:j===2?.31:j===3?.14:0,windup:j<2?1.1:ring?1.04:.92,
        radius:j<2?71:ring?99:82,inner64:46,ring64:ring,impact:j===4?.16:0,
        walking:j===7,open64:j===5?.55:0};
      const state=JSON.stringify(e);
      caveEnemies[0]=e;
      g.save();g.translate(97+195*(j%2),91+171*Math.floor(j/2));
      g.scale(j>=1&&j<=4?.83:1.5,j>=1&&j<=4?.83:1.5);
      if(j>=1&&j<=4)drawCaveEnemies();
      else {g.lineJoin="round";g.translate(0,36);drawCrystalGolem(e)}
      g.restore();
      if(state!==JSON.stringify(e))throw Error('Mutação de pose');
    }}""".replace('!!window.newArt',str(n==64).lower()))
    a.screenshot(path=f'/tmp/golem{n}.png')
 for ids,mute in [([i],False) for i in range(3)]+[([0,1,2],False),([0,1,2],True)]:
    result=a.evaluate("""async ([ids,mute])=>{
      const mixer=new OfflineAudioContext(1,12000,24000),master=mixer.createGain(),p={mute};
      master.gain.value=.76;master.connect(mixer.destination);
    """+art+"""
      for(const id of ids)golemCue64({ring64:id===1},id===2);
      const v=(await mixer.startRendering()).getChannelData(0);
      const pulse=start=>Math.max(...v.slice(start,start+1920).map(Math.abs));
      if(ids.length===1&&ids[0]===1&&!(pulse(0)>.08&&pulse(4320)>.08&&Math.abs(v[4320])<.001))throw Error('Separação das batidas');
      return [Math.max(...v.map(Math.abs)),Math.sqrt(v.reduce((s,x)=>s+x*x,0)/v.length)];
    }""",[ids,mute])
    assert result[0]==0 if mute else 0<result[0]<.5
    print(ids,mute,*[round(v,4) for v in result])
