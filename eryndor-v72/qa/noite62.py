"""Percurso de Elden pelo lado leste da segunda encruzilhada."""
import sys,os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 url=sys.argv[1]
 old=len(sys.argv)>3
 version='61' if old else '62'
 opts=dict(proxy=dict(server=os.environ['HTTPS_PROXY']),args=['--ignore-certificate-errors']) if url.startswith('https') else {}
 b=w.chromium.launch(executable_path=sys.argv[2],**opts)
 c=b.new_context(viewport=dict(width=393,height=740),has_touch=True,is_mobile=True)
 a=c.new_page()
 a.set_default_timeout(55000)
 errors=[]
 a.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
 key="elden60" if old else "elden61"
 a.add_init_script("if(!localStorage."+key+"&&!localStorage.elden"+version+")localStorage."+key+"=JSON.stringify({prologue:true,lv:20,hp:480,art:0,pots:5,blade:2,armor:2,time:9,bruma:{wins:3,style:3},ridge:{wins:20},bell61:3,cargo61:'ore'})")
 assert a.goto(url,timeout=80000).ok
 ev=a.evaluate
 wait=a.wait_for_function
 wait("last>0&&navigator.serviceWorker.controller")
 saved=ev("localStorage."+key)
 def tap(label):a.get_by_role("button",name=label,exact=True).tap()
 def move(k,cond):
    a.keyboard.down(k)
    try:wait(cond)
    finally:a.keyboard.up(k)
 def cross(k,z):
    move(k,'!!crossing')
    wait(f'!crossing&&p.vale.zone==={z}')
 def shot(name):
    print(name,ev('[p.vale.zone,p.x,p.y,p.hp,p.bruma.wins,p.star62,$("use").textContent]'))
    a.screenshot(path='/tmp/'+name+version+'.jpg',quality=84)
 try:
    assert ev('p.lv===20&&p.bruma.wins===3')
    cross('s',7);move('s','p.y>=580');cross('d',4)
    move('d','p.x>=548');shot('bruma')
    move('s','p.y>=672');shot('portal')
    tap('Câmara');wait('p.vale.zone===5&&!crossing')
    move('d','p.x>=242');shot('entrada')
    move('d','p.x>=410')
    wait('valeFoes[0].wind>0&&valeFoes[0].line')
    a.keyboard.down("w")
    shot('faixa')
    wait('p.y<=294');a.keyboard.up('w')
    wait('valeFoes[0].wind<=0')
    shot('esquiva')
    wait('valeFoes[0].wind>0&&!valeFoes[0].line')
    a.keyboard.down("s")
    shot('circulo')
    wait('p.y>=371');a.keyboard.up('s')
    wait('valeFoes[0].wind<=0')
    move('w','p.y<=344')
    if ev('valeFoes[0].x>p.x+30'):move('d','valeFoes[0].x<=p.x+30')
    a.keyboard.down('Space')
    try:
        for i in range(90):
            if ev('p.bruma.wins===7'):break
            a.keyboard.press('q');a.wait_for_timeout(400)
        assert ev('p.bruma.wins===7')
    finally:a.keyboard.up('Space')
    move('d','p.x>=685');shot('vitoria')
    if not old:
        tap("Astrolábio");shot("lente");tap("Retirar lente")
        assert ev("p.star62===1&&p.bell61===3&&p.cargo61==='ore'")
        c.set_offline(True)
        assert a.reload().from_service_worker
        wait('last>0&&p.star62===1')
        tap("Astrolábio")
        assert "Retirar lente" not in a.locator("#card").inner_text()
        tap("Voltar")
    move('a','p.x<=117');tap('Sair');wait('p.vale.zone===4&&!crossing')
    move('w','p.y<=320');tap('Guilda');tap('Sol · +5 de dano')
    assert ev('p.bruma.oath===2')
    if ev('p.y<299'):tap('Entrar no castelo')
    else:move("w","p.y<=292");tap("Entrar no castelo")
    wait('p.vale.zone===10&&!crossing')
    move('w','p.y<=354');move('a','p.x<=353');shot('biblioteca')
    if not old:
        a.locator('#task').tap();shot('guia');assert 'Castelo da Coroa' in a.locator('#card').inner_text();tap('Voltar')
    tap('Biblioteca');shot('livro')
    if old:tap("Voltar")
    else:
        before=ev("spellDamage()")
        tap("O céu partido");shot("entrega");tap("Montar a lente")
        assert ev("p.star62===2&&p.bruma.oath===2") and ev("spellDamage()")==before+3
        assert a.reload().from_service_worker
        wait("last>0&&p.star62===2")
        tap("Biblioteca");tap("O céu partido");shot("carta")
        assert "Montar a lente" not in a.locator("#card").inner_text()
        assert "Cedro" in a.locator("#card").inner_text() and ev("spellDamage()")==before+3
        tap("Voltar")
    move('d','p.x>=549');move('s','p.y>=505');tap('Sair do castelo');wait('p.vale.zone===4&&!crossing')
    move('s','p.y>=399');move('a','p.x<=190');shot('cedro');cross('a',7);move('a','p.x<=551');cross('w',0)
    assert ev("localStorage."+key)==saved and not errors,errors
    print("OK")
 except Exception:
    shot('falha');print(ev('valeFoes'));raise
