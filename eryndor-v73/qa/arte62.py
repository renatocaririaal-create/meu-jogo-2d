"""Rode a partir de v62, com v61 ou eryndor-v61 ao lado. Gera duas folhas em /tmp."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import numpy as np
import os

root=Path(__file__).resolve().parents[1]
old=next((root.parent/d for d in ('v61','eryndor-v61') if (root.parent/d/'src/vale-arte.js').is_file()),None)
if old is None:raise FileNotFoundError("Coloque v61 ou eryndor-v61 ao lado da pasta desta versão.")
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium'),args=['--no-sandbox'])
    for n,base in [(61,old),(62,root)]:
        page=browser.new_page(viewport={'width':1800,'height':680})
        page.set_content('<style>body{margin:0}</style><canvas id="map" width="1800" height="680"></canvas>')
        def js(name):return (base/'src'/(name+'.js')).read_text()
        def part(name,start,end):return js(name).split('function '+end+'(')[0].split('function '+start+'(')[-1]
        draw=js('vale-arte').split('function drawVale')[0]
        page.evaluate("""()=>{
        """+js('graficos-base')+js('mundo-terreno').split('g.scale')[0]+js('graficos-paisagem').split('function tuft')[0]+
        js('graficos-monstros').split('function slime')[0]+js('abrigos60').split('function pageLift60')[0]+
        'function crownHall('+part('coroas','crownHall','crownMotes')+draw+(js('mundo62')+js('duelo62')+js('arte62') if n==62 else '')+"""
        const p={vale:{zone:5},x:610},layer=paintVale();
        g=ctx;t=2.4;g.scale(2,2);box(0,0,900,340,'#16182e');
        const titles=['Repouso','Faixa','Círculo','Descarga','Brecha','Dano'];
        for(const [i,title] of titles.entries()){
          tag(75+i*150,13,title,cream);
          for(const echo of [false,true]){
            const x=690,y=340,repeat62=echo&&i===2,delay=repeat62?.68:echo?.74:.82;
            const e={x,y,id:3,i:2,name:echo?'Eco de Vésper':'Vésper',echo,hp:73,max:100,delay,
              wind:i===1||i===2?delay*.18:0,tx:658,ty:332,line:i===1,repeat62,radius:repeat62?48:55,
              impact:i===3?t-.055:-1,openUntil:i===4?t+1:0,flash:i===5?.15:0};
            const before=JSON.stringify(e);
            g.save();g.translate(i*150+92-x,(echo?282:121)-y);
            g.beginPath();g.rect(x-91,y-102,148,159);g.clip();
            g.drawImage(layer,0,0,930,560);
            valeMonster(e);
            if(JSON.stringify(e)!==before)throw Error("o desenho alterou o combate");
            g.restore();
          }
        }
        }""")
        page.screenshot(path=f'/tmp/pele{n}.png')
        if n==61:
            assert 'soundFX(' not in js('bruma').split('function brumaStep')[1]
            page.close()
            continue
        page.evaluate("""()=>{
          const p={x:146},t=1.57,cream="#ffe",clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
          const g=document.createElement('canvas').getContext('2d');
          """+'function box('+part('graficos-base','box','oval')+js('graficos-monstros').split('function slime')[0]+"""
          g.canvas.width=393;g.canvas.height=740;
          for(const x of [3,288])for(const echo of [true,false]){
            g.clearRect(0,0,393,740);
            g.save();g.scale(1.35,1.35);
            vesperArt62({x,y:300,echo,name:echo?'Eco de Vésper':'Vésper',openUntil:3,hp:70,max:100});
            g.restore();
            const edge=x===3?0:390;
            if(g.getImageData(edge,270,3,49).data.some((v,i)=>i%4===3&&v>100))throw Error("legenda cortada");
            if(!g.getImageData(x===3?12:377,295,4,1).data.some(Boolean))throw Error("barra ausente");
          }
          g.canvas.width=930;g.canvas.height=560;
          """+js('graficos-paisagem').split('function tuft')[0]+js('duelo62')+js('arte62')+"""
          for(const [line,radius] of [[true,55],[false,48],[false,55]])for(const q of [.01,.5,.99]){
            g.clearRect(0,0,930,560);
            vesperMark62({tx:228,ty:340,line,radius,repeat62:radius===48},q,0);
            const has=(x,y)=>g.getImageData(x,y,1,1).data[3]>0;
            const edge=line?28:radius;
            if(has(209,340)||!has(228,340+edge-2)||has(228,340+edge+2)||has(816,340)!==line)
              throw Error("marca fora do limite");
          }
        }""")
        page.evaluate("""()=>{
          const p={mute:false};let mixer,master;
          """+js('arte62')+"""
          window.renderCue=async(lines,mute)=>{
            p.mute=mute;mixer=new OfflineAudioContext(1,24000,24000);
            master=mixer.createGain();master.gain.value=.76;master.connect(mixer.destination);
            for(const line of lines)vesperSound62({line});
            return Array.from((await mixer.startRendering()).getChannelData(0));
          }
        }""")
        for lines in ([True],[False],[True,False]):
            a=np.array(page.evaluate('lines=>renderCue(lines,false)',lines))
            active=np.flatnonzero(np.abs(a)>.001)
            peak=np.max(abs(a))
            freq=np.fft.rfftfreq(len(a),1/24000)
            power=abs(np.fft.rfft(a))**2
            center=freq@power/power.sum()
            print(lines,'pico %.3f RMS %.3f fim %.3f s centroide %.1f Hz'%(peak,np.mean(a*a)**.5,active[-1]/24000,center))
            assert 0<peak<1 and active[-1]/24000<.68
            if len(lines)==1:
                assert (center>1000)==lines[0]
                if not lines[0]:
                    peaks=[(start+np.argmax(abs(a[start:end])))/24000 for start,end in [(0,5760),(5760,9840),(9840,14400)]]
                    assert .22<peaks[1]-peaks[0]<.26 and .15<peaks[2]-peaks[1]<.19
        assert not any(page.evaluate('renderCue([true,false],true)'))
        page.close()
    browser.close()
