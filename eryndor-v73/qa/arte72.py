"""python qa/arte72.py /tmp/chromium [saida.png]"""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
def js(name):
    return Path('src',name+'.js').read_text()
legacy=Path('../v71/src/elden-arte.js')
if not legacy.exists():legacy=Path('../eryndor-v71/src/elden-arte.js')
old=legacy.read_text() if legacy.exists() else js('elden-arte')
if not legacy.exists():
    print('Sem v71 adjacente. Ancião de referência omitido.')
    old='function mossGuardian(e){}'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[1])
    page=browser.new_page()
    page.set_content('<canvas width="1600" height="2520"></canvas>')
    page.add_script_tag(content=js('graficos-paisagem').split('function tuft')[0]+js('graficos-monstros').split('function slime')[0]+
        'function box'+js('graficos-base').split('function box')[1].split('function oval')[0]+"""
    const g=document.querySelector('canvas').getContext('2d'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),
      p={x:50,mute:false,vale:{zone:0}},cream="#ffe5a2",ink="#292839",shade="#16364555";
    let t,mixer,master;
    """+js('feira')+js('elden-arte')[js('elden-arte').index('function mossGuardian'):]+js('arte72')+'function oldGuardian'+old.split('function mossGuardian')[1])
    page.wait_for_function('marketLoaded')
    page.evaluate("""()=>{
    g.scale(2,2);
    for(let j=0;j<6;j++){
      const id=4+Math.floor(j/2);
      for(let k=0;k<5;k++){
        t=.14+k*.21;
        const delay=[.65,.95,1.2][id-4];
        const e={id,x:0,y:0,name:['Cogumelo de brasa','Goblin da rota','Ancião de Musgo'][id-4],
           hp:k===3?4:8,max:10,tx:12,ty:-6,radius:id===6?(k===3?62:44):33,
           walking:k===0,wait:k===4?(id===6?1.42:1.13):0,delay,wind:[0,.92,.45,.08,0][k]*delay};
        if(j%2){
          e.move72=id===4?'Esporos':id===5?'Bote':k===3?'Abalo':'Raízes';
          e.radius=id===4?46:id===5?31:k===3?68:42;
          if(id===4||k===3&&id===6)e.tx=e.ty=0;
          if(k===4){e.impact72=.14;e.open=t+1}
        }
        const before=JSON.stringify(e);
        g.save();g.translate(80+k*160,136+j*210);
        box(-80,-136,160,210,j%2?'#50795b':'#446f54');
        tag(0,-121,['Marcha','Aviso','Carga','Final','Impacto'][k]+(j%2?' • v72':' • v71'));
        if(j%2)drawFair72(e);
        else {
          if(e.wind>0)ellipse(e.tx,e.ty,e.radius,e.radius,'#fe454775');
          if(id===6)oldGuardian(e);else fairMonster(e);
        }
        g.restore();
        if(JSON.stringify(e)!==before)throw Error('mutação');
      }
    }}""")
    page.locator('canvas').screenshot(path=sys.argv[2] if len(sys.argv)>2 else '/tmp/poses72.png')

    for id in [4,5,6]:
        for cue,mute in [('aviso72',False),('aviso72',True)]:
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
