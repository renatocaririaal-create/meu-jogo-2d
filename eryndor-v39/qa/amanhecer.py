"""Observa dois ciclos no canvas e uma noite na pousada em perfil temporário."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    a=b.new_page(viewport={"width":852,"height":393})
    a.goto(sys.argv[1])
    if a.locator("#card.opening").is_visible(): a.get_by_text("Pular abertura",exact=True).click()
    a.wait_for_function("last>0")
    def sample(hour):
        return a.evaluate("""h=>new Promise(resolve=>{
          p.time=h;
          requestAnimationFrame(()=>requestAnimationFrame(()=>{
            const pixels=ctx.getImageData(0,0,C.width,C.height).data;
            let sum=0;
            for(let i=0;i<pixels.length;i+=400)sum+=pixels[i+1];
            resolve([Number(dark().toFixed(3)), Math.round(sum*400/pixels.length)]);
          }));
        })""",hour)
    print('ciclo',[(h,sample(h)) for h in [12,22,5,6,7,9,23,6,7]],flush=True)
    if len(sys.argv)>3: sys.exit()
    for sector in ['village','harbor','coast']:
        a.evaluate("s=>{p.coast=s==='coast';p.harbor=s==='harbor';p.x=320;p.y=350}",sector)
        day=sample(10)[1]
        night=sample(23)[1]
        dawn=sample(6)
        print(sector,day,night,dawn)
        assert dawn[0]==0 and abs(dawn[1]-day)<9 and night<day*.86
    a.evaluate("()=>{p.coast=false;p.time=23;enter(rooms[3]);service()}")
    a.get_by_text("Até amanhecer",exact=True).click()
    assert a.evaluate("!room && p.time>=7 && dark()===0")
    a.reload()
    assert a.evaluate("dark()===0")
    b.close()
