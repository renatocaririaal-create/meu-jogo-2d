"""Partida migrada, percurso por controles e retorno offline."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=393,height=760),has_touch=True)
    page.set_default_timeout(27000)
    errors=[]
    page.on("pageerror",lambda e:(errors.append(str(e)),print(e,flush=True)))
    page.add_init_script("if(!localStorage.elden09)localStorage.elden09=JSON.stringify({lv:24,xp:389,gold:238,hp:383,party:true,vocation:'Guardião',watch:{paid:true,marks:7}})")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    ev=page.evaluate
    old=ev("localStorage.elden09")
    page.wait_for_function("last>0&&forestReady&&navigator.serviceWorker.controller")
    def walk(k,cond):
        page.keyboard.down(k)
        try:page.wait_for_function(cond)
        finally:page.keyboard.up(k)
    def cross(k,z):
        walk(k,'!!crossing')
        page.wait_for_function('!crossing&&'+('p.harbor' if z==-1 else f'!p.harbor&&p.vale.zone==={z}'))
        print(z,ev('[p.x,p.y]'),flush=True)
    page.locator('#bag').tap()
    page.get_by_text('Mundo',exact=True).tap()
    page.get_by_text('Mapa das estradas',exact=True).tap()
    page.get_by_text('Voltar',exact=True).tap()
    cross('s',7)
    walk('s','p.y>=307')
    page.screenshot(path='/tmp/road10.png')
    cross('d',1);cross('a',7)
    walk('a','p.x<=550')
    page.context.set_offline(True)
    page.reload()
    page.wait_for_function('last>0&&p.vale.zone===7')
    walk('s','p.y>=585')
    cross('d',4);cross('a',7)
    cross('a',6);cross('d',7)
    walk('d','p.x>=545')
    walk('w','p.y<=313')
    cross('a',-1);cross('a',7)
    walk('d','p.x>=545')
    cross('w',0)
    assert old==ev("localStorage.elden09") and ev("p.gold===238&&p.xp===389&&p.party&&p.lv===24&&p.watch.paid")
    assert not errors,errors
    print("OK • ida, volta e recarga offline")
    b.close()
