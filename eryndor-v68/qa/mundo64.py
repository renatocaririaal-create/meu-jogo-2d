"""Verificações de arte isolada em relógio fixo, sem mover o personagem."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64
root=Path(__file__).resolve().parents[1]
old=next(p for p in [root.parent/'v63',root.parent/'eryndor-v63'] if p.exists())
base=(old/'index.html').read_text()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium')
 a=b.new_page(viewport=dict(width=393,height=740),is_mobile=True,has_touch=True,service_workers='block')
 a.add_init_script("localStorage.elden62=JSON.stringify({prologue:true,time:9})")
 errors=[]
 a.on("pageerror",lambda e:errors.append(str(e)))
 a.route('http://localhost/**',lambda r:r.fulfill(body=base,content_type='text/html') if r.request.url.endswith('/') else r.fulfill(path=old/r.request.url.split('/')[-1]) if r.request.url.endswith('.js') else r.abort())
 a.goto('http://localhost/')
 a.wait_for_function('last>0')
 a.add_script_tag(content=(root/'src/mundo64.js').read_text())
 assert a.evaluate("""()=>{
    const order=[1,0,2];
    for(let i=0;i<500;i++){
      const row=[0,1,2].map(k=>lampPhase64(k,i/100));
      if(row.filter(Boolean).length>1||row.some(v=>v<0||v>1))return false;
      if(i%100===45&&i<300&&row[order[Math.floor(i/100)]]!==1)return false;
    }
    for(const width of [234,263,287,320,340]){
      const k=boatScale64(width),x=Math.min(216+34*k,width-34*k);
      for(let hero=116;hero<=244;hero++){
        const left=Math.max(0,hero-width/2);
        if(x-32*k<left||x+32*k>left+width)return false;
      }
    }
    return true;
 }""")
 # Exercício isolado da física real das duas áreas. O avatar do teste do navegador não é usado.
 for name,start,end,limits in [('caverna','caveStep','drawCave',[60,885,180,395]),('mundo-farol','coastStep','coastArt',[80,905,310,413])]:
  for basePath in [old,root]:
   source=(basePath/'src'/(name+'.js')).read_text().split("function "+start+"(")[1].split("function "+end+"(")[0]
   n=a.evaluate("""([code,limits])=>{
    const step=Function('const p={caveQuest:1},$=()=>({}),pilot=null,keys={},held=false,atExit=()=>false,atBeacon=()=>false,jettyNear=()=>false,paused=()=>true,followCompanion=()=>{};let fx=[];function run('+code+';return (x,y,dx,dy)=>{p.x=x;p.y=y;run(0,dx,dy);return [p.x,p.y]}')();
    const [l,r,u,d]=limits;
    let n=0;
    for(let x=l-1;x<=r+1;x++)for(let y=u-1;y<=d+1;y++){
      const [cx,cy]=step(l,u,x-l,y-u);
      if(cx!==clamp(x,l,r)||cy!==clamp(y,u,d))throw Error('Limite inesperado');
      n++;
    }
    return n;
  }""",[source,limits])
   print(basePath.name,name,n)
 for step,stamp in enumerate([.45,1.45,2.45,.45]):
  for mine in [True,False]:
   shot=a.evaluate("""([mine,stamp,step])=>{
     const canvas=document.createElement("canvas"),prev=g,tm=t,oldWidth=vw;vw=950;
     canvas.width=574;canvas.height=462;
     try{
      t=stamp;p.signal64=step===3?3:0;
      g=canvas.getContext('2d');g.scale(2,2);g.translate(mine?-465:-95,-66);
      if(mine){caveFloor();drawMine64()}
      else{g.drawImage(coastArt(),0,0,960,540);drawShore64()}
      delete p.signal64;return canvas.toDataURL('image/jpeg',.94).split(',')[1];
     }finally{g=prev;t=tm;vw=oldWidth}
    }""",[mine,stamp,step])
   Path('/tmp/'+('gruta' if mine else 'mar')+str(step)+'64.jpg').write_bytes(base64.b64decode(shot))
 assert not errors,errors
 print('OK 8 quadros, 500 instantes e 645 enquadramentos')
