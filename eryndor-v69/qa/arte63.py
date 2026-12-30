"""Folhas comparáveis no Chromium móvel, poses isoladas, sem mover o jogador."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'))
    for n in (62,63):
        base=next(f for f in (root.parent/('v'+str(n)),root.parent/('eryndor-v'+str(n))) if f.exists())
        a=b.new_page(viewport=dict(width=390,height=510),is_mobile=True,has_touch=True)
        a.set_content('<meta name=viewport content="width=device-width"><style>body{margin:0}</style><canvas id="map" width="390" height="510"></canvas>')
        def js(name):return (base/'src'/(name+'.js')).read_text()
        art=js('arte63') if n==63 else ''
        a.evaluate("""()=>{"""+js('graficos-base')+js('graficos-paisagem').split('function tuft')[0]+
            js('cristal')+js('presas')+js('feras')+js('graficos-monstros')+art+"""
        const p={x:200},cream='#fffdd9',canReflect=()=>false;
        t=1.25;g=ctx;box(0,0,390,510,'#273e44');
        for(const [j,label] of ['Repouso','Preparo','Salto e disparo','Dano'].entries()){
          tag(195,12+j*125,label);
          for(const id of [0,1]){
            const e={id,x:0,y:0,flash:j===3?.12:0,warn:j===1?.8:j===2?.57:0,duration:1,
              mark:{x:140,y:0},radius:24,jump:j===2&&!id?13:0,bracing63:j===1,cover63:false};
            const state=JSON.stringify(e);
            g.save();g.translate(98+195*id,113+j*125);g.scale(2,2);
            g.beginPath();g.rect(-45,-49,90,59);g.clip();slime(e);g.restore();
            if(state!==JSON.stringify(e))throw Error('A arte alterou o estado');
          }
        }}""")
        a.screenshot(path=f'/tmp/bichos{n}.png')
    for ids,mute in [([i],False) for i in range(4)]+[([0,1,2,3],False),([0,1,2,3],True)]:
        result=a.evaluate("""async ([ids,mute])=>{
          const mixer=new OfflineAudioContext(1,12000,24000),master=mixer.createGain(),p={mute};
          master.gain.value=.76;master.connect(mixer.destination);
        """+art+"""
          for(const id of ids)forestCue63({id});
          const v=(await mixer.startRendering()).getChannelData(0);
          const peak=Math.max(...v.map(Math.abs)),rms=Math.sqrt(v.reduce((s,x)=>s+x*x,0)/v.length);
          return [peak,rms,Math.max(...v.map((x,i)=>Math.abs(x-(v[i-1]||0))))];
        }""",[ids,mute])
        assert result[0]==0 if mute else 0<result[0]<.5
        print(ids,mute,*[round(v,4) for v in result])
