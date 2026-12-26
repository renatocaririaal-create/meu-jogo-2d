"""Verifica o piso desenhado, a passagem e a recarga offline das duas trilhas."""
import math
import sys
from playwright.sync_api import sync_playwright

def bandas(rows):
    # Uma borda de pedra é local. Uma sequência de riscos horizontais
    # concentra o contraste entre linhas em um único período de 3 a 8 px.
    d = [b-a for a,b in zip(rows,rows[1:])]
    power = sum(v*v for v in d)
    if not power:
        return 0
    return max(2*abs(sum(v*complex(math.cos(i*w),math.sin(i*w))
                       for i,v in enumerate(d)))**2/(len(d)*power)
               for w in (2*math.pi*j/len(d) for j in range(len(d)//8,len(d)//3+1)))

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else None)
    failures=[]
    for name,x,end in [('norte',1090,202),('sul',815,492)]:
        page=browser.new_page(viewport={'width':393,'height':744},has_touch=True)
        page.on('pageerror',lambda e: failures.append(str(e)))
        page.add_init_script(f"""if(!localStorage.elden23) localStorage.elden23=JSON.stringify({{
          x:{x},y:350,q:4,lv:24,hp:560,hunt:3,dead:[0,1,2,3,4],time:9}})""")
        page.goto(sys.argv[1])
        if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
        page.wait_for_function("last>0 && navigator.serviceWorker.controller")
        rows=page.evaluate("""([x,end])=>{
          const ctx=ground.getContext('2d'), y0=path(x), rows=[];
          const s=Math.sign(end-y0);
          for(let j=0;j<3*(Math.abs(end-y0)-75);j++){
            const y=y0+s*(30+j/3),k=(y-y0)/(end-y0);
            const cx=x+9*Math.sin(2*Math.PI*k);
            const data=ctx.getImageData(Math.round(cx*3)-12,Math.round(y*3),24,1).data;
            let v=0;
            for(let i=1;i<data.length;i+=4)v+=data[i]/24;
            rows.push(v);
          }
          return rows;
        }""",[x,end])
        score=bandas(rows)
        print(name,'concentração de faixas',round(score,3),flush=True)
        if score>.24: failures.append(name+' com listras')
        for key,target in ([('w',end),('s',350)] if end<350 else [('s',end),('w',350)]):
            page.keyboard.down(key)
            try:
                page.wait_for_function('p.y'+('<=' if key=='w' else '>=')+str(target),timeout=15000)
            finally:
                page.keyboard.up(key)
        page.context.set_offline(True)
        assert page.reload().from_service_worker
        assert page.evaluate('p.lv===24 && p.hunt===3')
        page.close()
    browser.close()
    assert not failures,failures
