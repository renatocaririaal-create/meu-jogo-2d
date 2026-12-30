"""Execute em v61 com a pasta v60 ao lado. Gera comparativos em /tmp."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import numpy as np
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'),args=['--no-sandbox'])
    for n in [60,61]:
        page=browser.new_page(viewport={'width':1200,'height':450})
        page.set_content('<style>body{margin:0}</style><canvas width="1200" height="450"></canvas>')
        base=root if n==61 else root.parent/'eryndor-v60'
        if not base.exists():base=root.parent/'v60'
        def js(name):return (base/'src'/(name+'.js')).read_text()
        art=js('serra-arte').split('function ridgeMonster')[1].split('function drawRidge')[0]
        if n==61:assert 'ridgeSkin61(e)' in art
        page.evaluate("""()=>{
        const g=document.querySelector('canvas').getContext('2d'),p={x:600},t=1.26;
        const clamp=(a,b,c)=>Math.min(c,Math.max(a,b)),ridgeNames={2:"Esqueleto",4:"Orc"};
        function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
        function tag(x,y,s,c){g.font="bold 8px sans-serif";g.textAlign="center";g.fillStyle=c;g.fillText(s,x,y-1)}
        """+js('mundo-terreno').split('g.scale')[0]+js('graficos-paisagem').split('function tuft')[0]+
        (js('arte61') if n==61 else '')+'function ridgeMonster'+art+"""
        box(0,0,1200,450,'#263e43');g.scale(2,2);
        const captions=['Repouso','Guarda / passo','Preparo','Impacto','Brecha'];
        for(const [i,title] of captions.entries()){
          const x=i*120+58;
          tag(x,12,title,'#fff1ce');
          for(const id of [2,4]){
            const y=id===2?94:200,delay=id===2?.57:1.42;
            const top=id===2?79:87;
            g.save();g.beginPath();g.rect(x-57,y-top,116,top+16);g.clip();
            box(x-57,y-top,116,top+16,'#69955b');
            ridgeMonster({id,x,y,life:100,hp:82,mark:{x:x+(id===2?30:42),y:y+16},impact:i===3?t:-10,turn:i>=2?1:0,
              delay,wind:i===2?delay*.12:0,radius:id===2?28:58,block:id===2&&i===1,
              walking:i===1,wait:i===3?(id===2?1.15:2):.8,flash:i===4?.13:0,stun:i===4?1:0});
            g.restore();
          }
        }
        }""")
        page.screenshot(path=f'/tmp/pele{n}.png')
        page.evaluate("""async()=>{
          const p={mute:false};
          """+js('trilha').split('function unlockSound')[0]+js('trilha')[js('trilha').index('function playSlice'):js('trilha').index('function regionScore')]+
          (js('arte61') if n==61 else (base/'efeitos.js').read_text()+'\nfunction ridgeSound61(e){soundFX(9)}')+"""
          window.renderCue=async(ids,mute)=>{
            p.mute=mute;
            mixer=new OfflineAudioContext(1,48000,24000);
            master=mixer.createGain();master.gain.value=.76;master.connect(mixer.destination);
            if(encoded.efeitos&&!suites.efeitos)suites.efeitos=await mixer.decodeAudioData(Uint8Array.from(atob(encoded.efeitos),c=>c.charCodeAt(0)).buffer);
            for(const id of ids)ridgeSound61({id});
            return Array.from((await mixer.startRendering()).getChannelData(0));
          }
        }""")
        for ids in ([2],[4],[2,4]):
            a=np.array(page.evaluate('ids=>renderCue(ids,false)',ids))
            active=np.flatnonzero(np.abs(a)>.001)
            peak=np.max(abs(a))
            freq=np.fft.rfftfreq(len(a),1/24000)
            power=abs(np.fft.rfft(a))**2
            print(n,ids,'pico %.3f RMS %.3f fim %.3f s centroide %.1f Hz'%(peak,np.mean(a*a)**.5,active[-1]/24000,freq@power/power.sum()))
            assert 0<peak<1
            if n==61 and len(ids)==1:
                assert active[-1]/24000<(.57 if ids==[2] else 1.42)
                assert (freq@power/power.sum()>1000)==(ids==[2])
        assert not any(page.evaluate('renderCue([2,4],true)'))
        page.close()
    browser.close()
