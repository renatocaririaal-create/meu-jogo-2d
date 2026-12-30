import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium')
 for v,url in zip(('65','66'),sys.argv[1:]):
    a=b.new_page(is_mobile=True,has_touch=True,viewport={'width':350,'height':660})
    a.add_init_script("""localStorage.elden64=JSON.stringify({prologue:true,gold:100,watch:{resin:7,paid:true,marks:-2}});
      const write=Storage.prototype.setItem;window.denied=true;
      Storage.prototype.setItem=function(k,v){if(window.denied)throw new DOMException("quota","QuotaExceededError");write.call(this,k,v)}""")
    a.goto(url)
    a.wait_for_function("last>0&&!saved")
    a.wait_for_timeout(260)
    print(v,a.evaluate("[p.watch.resin,p.watch.marks,$('roleName').innerText]"))
    a.screenshot(path='/tmp/aviso'+v+'.jpg',quality=86)
    if v=='66':assert a.evaluate("p.watch.resin===0&&p.watch.marks===7&&$('roleName').innerText==='Sem salvar!'")
    a.evaluate("window.denied=false")
    a.wait_for_function("saved&&$('roleName').innerText==='Viajante'")
    assert a.evaluate('JSON.parse(localStorage.elden'+v+').gold===100')
    a.close()
