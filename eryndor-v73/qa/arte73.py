"""python qa/arte73.py [chromium] [prancha.png] • v72 opcional ao lado."""
import base64,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import numpy as np
root=Path(__file__).resolve().parents[1]
old=next((root.parent/x for x in ('v72','eryndor-v72') if (root.parent/x/'src/arte62.js').exists()),None)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=sys.argv[1] if len(sys.argv)>1 else '/tmp/chromium')
 a=b.new_page(viewport=dict(width=393,height=710),is_mobile=True,has_touch=True,device_scale_factor=2)
 a.set_content('<meta name="viewport" content="width=device-width"><style>body{margin:0}</style><canvas id="map" width="1920" height="1320" style="width:393px"></canvas>')
 for base,n in ([(old,72)] if old else [])+[(root,73)]:
    def js(name):return (base/'src'/(name+'.js')).read_text()
    a.evaluate("""n=>{
    const p={x:480},cream='#ffe5a2';let mixer,master;
    """+js('graficos-base')+js('graficos-paisagem').split('function tuft')[0]+js('graficos-monstros').split('function slime')[0]+js('mundo62')+js('duelo62')+js('arte62')+"""
    paintSky62();g=ctx;t=2.4;g.save();g.scale(2,2);
    if(n===72||!window.old)box(0,0,960,660,'#14162f');
    if(n===72)window.old=true;
    for(const echo of [false,true]){
      const row=(n===72?0:2)+Number(echo);
      const titles=['Repouso',echo&&n===73?'Diagonal':'Faixa','Círculo',echo?(n===73?'Cruz':'Repetição'):'Carga inicial','Impacto','Brecha','Reação'];
      for(const [i,title] of titles.entries()){
        const x=530,y=343,repeat62=i===3&&echo,line=i===1,delay=echo?(line?.74:repeat62?.94:.92):.82;
        const e={x,y,name:echo?'Eco de Vésper':'Vésper',echo,hp:73,max:100,delay,
          wind:i>0&&i<4?delay*(i===3&&!echo?.82:.19):0,tx:501,ty:342,line,repeat62,radius:repeat62?48:55,
          impact:i===4?t-.06:-1,openUntil:i===5?t+.64:0,flash:i===6?.15:0,slope73:line&&echo?.42:0,cross73:repeat62};
        const before=JSON.stringify(e);
        g.save();g.translate(2+i*137,row*165);
        tag(67,12,(i?'':'v'+n+' · ')+title,cream);
        g.beginPath();g.rect(0,16,134,147);g.clip();
        g.translate(78-x,116-y);g.drawImage(ground,0,0);
        vesperArt62(e);
        if(JSON.stringify(e)!==before)throw Error('desenho alterou a luta');
        g.restore();
      }
    }
    g.restore();
    if(n===73){
      const c=document.createElement("canvas");c.width=930;c.height=560;
      g=c.getContext("2d",{willReadFrequently:true});
      let tests=0;
      for(const attack of [{line:true},{line:true,slope73:.42},{line:true,slope73:-.42},{radius:55},{cross73:true,radius:48}]){
        for(const tx of [224,545])for(const q of [.02,.54,.99,1]){
          const e={...attack,tx,ty:343};
          g.clearRect(0,0,930,560);vesperMark62(e,q,q===1?.8:0);
          const pixels=g.getImageData(0,0,930,560).data;
          for(let y=230;y<460;y+=3)for(let x=200;x<870;x+=3){
            const safe=vesperSafe73(e,{x,y});
            if([-2,2].some(dx=>[-2,2].some(dy=>vesperSafe73(e,{x:x+dx,y:y+dy})!==safe)))continue;
            if((pixels[4*(x+930*y)+3]===0)!==safe)throw Error(JSON.stringify({x,y,e,q,safe}));
            tests++;
          }
        }
      }
      window.tests=tests;
      c.width=786;c.height=1420;g.scale(2,2);
      for(const x of [4,389]){
        g.clearRect(0,0,393,710);
        vesperArt62({x,y:300,echo:true,hp:45,max:100,name:'Eco de Vésper',openUntil:t+1});
        if(g.getImageData(x===4?0:784,408,2,67).data.some((v,i)=>i%4===3&&v>100))throw Error('legenda cortada');
      }
    }
    window.cue=async(keys,mute)=>{
      p.mute=mute;mixer=new OfflineAudioContext(1,24000,24000);
      master=mixer.createGain();master.gain.value=.76;master.connect(mixer.destination);
      for(const key of keys){
        const e={echo:key>=2,line:key===1||key===3,cross73:key===4,repeat62:key===4};
        if(key<5)vesperSound62(e);else vesperImpact73(e,key===6);
      }
      return Array.from((await mixer.startRendering()).getChannelData(0));
    };
    }""",n)
    bank=[]
    for k in range(5 if n==72 else 7):
        samples=np.array(a.evaluate('k=>cue([k],false)',k))
        peak=max(abs(samples));rms=np.sqrt(np.mean(samples**2))
        end=np.flatnonzero(abs(samples)>.001)[-1]/24000
        power=abs(np.fft.rfft(samples))**2
        print(n,k,'pico %.4f RMS %.4f fim %.3f centroide %.0f'%(peak,rms,end,np.arange(len(power))@power/power.sum()))
        assert 0<peak<.5 and end<[.82,.82,.92,.74,.94,.22,.28][k]
        bank.append(samples)
    if n==73:
        assert len(set(x.tobytes() for x in bank))==7
        assert not any(a.evaluate('cue([0,1,2,3,4,5,6],true)'))
        assert np.array_equal(bank[3],a.evaluate('cue([3],false)'))
        print('Pontos',a.evaluate('tests'))
 path=Path(sys.argv[2] if len(sys.argv)>2 else '/tmp/poses73.png')
 path.write_bytes(base64.b64decode(a.evaluate('document.querySelector("canvas").toDataURL().split(",")[1]')))
 b.close()
