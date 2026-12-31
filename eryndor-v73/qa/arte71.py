"""Na raiz da versão, python qa/arte71.py /tmp/chromium [saida.png]."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
def js(name):
    return Path("src",name+".js").read_text()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[1])
    page=browser.new_page()
    page.set_content('<canvas width="800" height="600"></canvas>')
    page.add_script_tag(content=js("graficos-paisagem").split("function tuft")[0]+js("feras")+js("ambar")+js("arte63")+js("arte71")+"""
    const g=document.querySelector("canvas").getContext("2d"),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),
      p={x:80,mute:false},cream="#fff3cc";
    let t=.15,mixer,master;
    g.fillStyle="#558960";g.fillRect(0,0,800,600);
    for(let j=0;j<4;j++){
      const id=j<2?2:3;
      for(let k=0;k<5;k++){
        t=.14+k*.21;
        const e={id,x:0,y:0,flank:1,mark:{x:55,y:10},duration:1,warn:[0,id===2?.78:.62,.55,.28,0][k],
          jump:id===2&&k===3?18:0,stunned:k===4?1:0};
        const before=JSON.stringify(e);
        g.save();g.translate(80+160*k,125+150*j);g.scale(2,2);
        if(j%2)fera71(e,0,0);else forestFoe(e,0,0,id===3);
        g.restore();
        if(JSON.stringify(e)!==before)throw Error("mutação");
      }
    }""")
    page.locator("canvas").screenshot(path=sys.argv[2] if len(sys.argv)>2 else "/tmp/poses71.png")
    for id in [2,3]:
        for cue,mute in [('forestCue63',False),('aviso71',False),('aviso71',True)]:
            peak,rms=page.evaluate("""async ([id,fn,mute])=>{
              mixer=new OfflineAudioContext(1,9600,24000);master=mixer.createGain();
              master.gain.value=.76;master.connect(mixer.destination);p.mute=mute;
              window[fn]({id});
              const a=(await mixer.startRendering()).getChannelData(0);
              return [Math.max(...a.map(Math.abs)),Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length)];
            }""",[id,cue,mute])
            print(id,cue,mute,round(peak,5),round(rms,5))
            assert peak==rms==0 if mute else 0<rms<peak<1
    browser.close()
