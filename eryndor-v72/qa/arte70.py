"""Na raiz da versão, execute python qa/arte70.py /tmp/chromium."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=sys.argv[1])
    page=browser.new_page()
    page.set_content('<canvas width="760" height="600"></canvas>')
    def source(name):
        return (Path("src")/(name+".js")).read_text()
    page.add_script_tag(content=source("graficos-paisagem").split("function tuft")[0]+
        source("graficos-monstros").split("function slime")[0]+source("arte70")+source("porto-arte")+"""
    const g=document.querySelector("canvas").getContext("2d"),p={x:884,mute:true},ink="#28243a",cream="#fff4ca",shade="#58263855",
      box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
    let mixer,master,t=.4,crab={x:950,y:330,ty:330,hp:67,life:100,turn:0,warn:.15,flash:0};
    box(0,0,760,600,"#eabc83");
    let index70=0;
    const labels70=[],write70=g.fillText.bind(g);
    g.fillText=(text,...args)=>{labels70.push([index70,text,g.measureText(text).width]);write70(text,...args)};
    function frame70(props){
      Object.assign(crab,props);
      g.save();g.translate(190+380*(index70%2)-950,115+200*Math.floor(index70/2)-330);
      g.beginPath();g.rect(760,215,380,200);g.clip();
      drawCrab();g.restore();index70++;
    }
    frame70({});frame70({turn:1,dir70:-1,end70:794});
    frame70({dir70:1,end70:1106});frame70({warn:0,dash70:.2,x:1000});
    frame70({x:950,dash70:0,turn:2,open70:.94,impact70:.08});frame70({flash:.115,impact70:0,open70:0});
    """)
    page.locator("canvas").screenshot(path="/tmp/arte70.png")
    labels=page.evaluate("labels70")
    assert len(labels)==1 and labels[0][:2]==[4,"Vulnerável"] and labels[0][2]<=80, labels
    print("Placa em seis poses",labels)
    animation=page.evaluate("""()=>{
      function pixels(seconds){
        t=seconds;g.clearRect(0,0,760,600);
        g.save();g.translate(-570,-30);drawCrab();g.restore();
        return g.getImageData(0,0,760,600).data;
      }
      return [{warn:.5,turn:0,flash:0},{turn:1},{warn:0,dash70:.2},{dash70:0,open70:.8}].map(state=>{
        Object.assign(crab,state);
        const a=pixels(.2),b=pixels(.35);
        return a.reduce((n,v,i)=>n+(v!==b[i]),0);
      });
    }""")
    assert min(animation)>100, animation
    print("Amostras RGBA alteradas em 150 ms",animation)
    results=page.evaluate("""async()=>{
      const ret={};
      for(const name of ["ring","lane","surf","slam","stop","pearl","chip","mix","mute","repeat"]){
        mixer=new OfflineAudioContext(1,9600,24000);master=mixer.createGain();master.gain.value=.76;master.connect(mixer.destination);
        p.mute=name==="mute";
        if(["mix","mute","repeat"].includes(name)){
          if(name==="mix"||name==="mute")crab={turn:1,impact70:.2,open70:1.15,flash:.13};
          shellAudio70(crab);
        }else tideSound70(name);
        const a=(await mixer.startRendering()).getChannelData(0);
        ret[name]=[Math.max(...a.map(Math.abs)),Math.sqrt(a.reduce((s,v)=>s+v*v,0)/a.length)].map(n=>+n.toFixed(5));
      }
      return ret;
    }""")
    print(results)
    for key,(peak,rms) in results.items():
        if key in ("mute","repeat"):
            assert peak==0
        else:
            assert 0<rms<peak<.6
    browser.close()
