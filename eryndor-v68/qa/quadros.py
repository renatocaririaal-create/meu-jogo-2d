"""Medição comparativa em Chromium sem aceleração de hardware garantida."""
import sys, statistics
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=sys.argv[2])
    for w,h in [(1280,720),(852,393),(393,852)]:
        p = browser.new_page(viewport=dict(width=w,height=h),has_touch=True,device_scale_factor=1 if w==1280 else 3)
        p.goto(sys.argv[1])
        if p.locator("#card.opening").is_visible(): p.get_by_text("Pular abertura",exact=True).click()
        frames=p.evaluate("""() => new Promise(done=>{
            const samples=[];
            let prev;
            function tick(now){
                if(prev) samples.push(now-prev);
                prev=now;
                if(samples.length<65) requestAnimationFrame(tick);
                else done(samples.slice(5));
            }
            requestAnimationFrame(tick)
        })""")
        print(w, round(statistics.median(frames),1),round(sorted(frames)[56],1),flush=True)
        p.screenshot(path=f"/tmp/{sys.argv[3]}{w}.png")
        p.close()
    browser.close()
