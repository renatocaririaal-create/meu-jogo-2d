"""Cenários determinísticos de combate, recursos, eventos, salvamento e áudio."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=sys.argv[2])
    page=b.new_page(viewport=dict(width=393,height=760),has_touch=True)
    page.set_default_timeout(35000)
    errors=[]
    page.on("pageerror",lambda e:(errors.append(str(e)),print(e,flush=True)))
    page.add_init_script("if(!localStorage.elden10)localStorage.elden10=JSON.stringify({lv:24,xp:389,gold:238,hp:500,party:true,vocation:'Guardião',watch:{paid:true,marks:7}})")
    page.goto(sys.argv[1])
    if page.locator("#card.opening").is_visible(): page.get_by_text("Pular abertura",exact=True).click()
    ev=page.evaluate
    old=ev("localStorage.elden10")
    def tap(s):page.get_by_role("button",name=s,exact=True).tap()
    def check(name,code):
        assert ev('()=>{'+code+'}'),name
        print(name,'OK',flush=True)
    page.wait_for_function("last>0&&forestReady&&navigator.serviceWorker.controller")
    tap('Mochila');tap("Ajustes");tap('Som');tap('Silenciar')
    assert ev('p.mute')
    tap('Mochila');tap("Ajustes");tap('Som');tap('Ativar áudio')
    page.wait_for_function('suites.temas&&suites.efeitos&&mixer.state==="running"')
    check("15 regiões e 10 efeitos",'''for(const [name,len,n] of [["temas",10,15],["efeitos",2,10]]){
      const a=suites[name],data=a.getChannelData(0);
      for(let i=0;i<n;i++){
        if(!data.subarray(i*len*a.sampleRate,(i+1)*len*a.sampleRate).some(x=>Math.abs(x)>.003))return false;
        const s=playSlice(name,i,.2,.01,len);if(!s)return false;s.stop();
      }}return true''')
    check("passos",'''p.x=320;p.y=350;if(groundSound()!==2)return false;p.x=610;if(groundSound()!==1)return false;p.x=815;return groundSound()===0''')
    ev("valeMove(8,550,314)")
    page.wait_for_function('valeLayer')
    page.screenshot(path='/tmp/serra11.png')
    check("goblin",'''let e=valeFoes[0];p.x=e.x;p.y=e.y;e.wait=0;ridgeAI(e,.01);ridgeAI(e,.6);
      let x=e.x;ridgeAI(e,.1);return e.x<x&&e.called&&valeFoes.filter(a=>a.id===7).length===1''')
    check("escudo",'''let e=valeFoes[2];p.x=e.x-18;p.y=e.y;e.wait=.4;ridgeAI(e,.03);cd=magic=0;attack(false);if(e.life!==e.hp)return false;attack(true);return e.stun>0&&e.life>e.hp''')
    check("teia e veneno",'''let e=valeFoes[3];p.x=e.x;p.y=e.y;e.wait=0;ridgeAI(e,.02);ridgeAI(e,.9);let x=p.x,h=p.hp;aid=5;ridgeStep(.1,10,0);for(let j=0;j<10;j++)ridgeStep(.1,0,0);return web>0&&venom>0&&p.x-x<4&&p.hp<h''')
    check("orc",'''let e=valeFoes[4];p.x=e.x;p.y=e.y;e.wait=0;ridgeAI(e,.02);let h=p.hp;ridgeAI(e,1);if(p.hp!==h)return false;ridgeAI(e,.5);return h-p.hp>max()*.3''')
    check("dragão",'''p.hp=max();web=venom=0;let e=valeFoes[5];p.x=e.x-26;p.y=e.y;e.wait=0;ridgeAI(e,.02);cd=0;attack(false);if(!e.flying||e.life!==e.hp)return false;
      let h=p.hp;ridgeAI(e,1.3);if(e.flying||p.hp>=h)return false;e.hp=e.life*.42;e.wait=0;ridgeAI(e,.02);return e.phase===2&&e.radius===65&&e.flying''')
    page.screenshot(path='/tmp/draco11.png')
    check("escama",'''const e=valeFoes.find(a=>a.id===5);e.hp=1;magic=0;attack(true);return p.ridge.wins&32''')
    check("defesa em grupo",'''p.x=540;p.y=308;p.time=12;ridgeRaid();ridgeRaid();if(valeFoes.filter(e=>e.id===6).length!==1)return false;
      for(let j=0;j<340;j++){t+=.04;villageStep(.04)}return p.ridge.escorts===1&&!p.ridge.raid''')
    check("sono e caravana",'''p.time=23;villageStep(.1);if(!workers.every(a=>a.asleep)||travelingShop())return false;
      p.time=8;const x=travelingShop().x;p.time=12;return travelingShop().x>x''')
    check("minério, pesca e limites",'''for(let i=0;i<2;i++){advanceValeDay();for(const [x,y] of [[774,364],[1125,279]]){p.x=x;p.y=y;ridgeTalk();ridgeTalk()}}
      p.x=634;p.y=418;return p.ridge.ore===2&&p.ridge.fish===2''')
    power=ev("dmg()")
    tap('Bancada');tap('Forjar fio • 2 minérios')
    assert ev('dmg()')==power+4 and ev('p.ridge.ore===0')
    tap('Bancada');tap('Preparar poção • 2 peixes')
    check('troca sem estoque','return !p.ridge.fish&&p.pots===2')
    ev('tradeCart()');tap('Vender peixe • 5')
    assert ev('p.gold===238')
    ev('valeMove(9,768,350);valeFoes=[]')
    tap('Baú');tap('Recolher tesouro');tap('Baú')
    assert ev('p.gold===283&&p.ridge.chest')
    ev('valeMove(4,550,283)')
    tap('Entrar no castelo')
    page.wait_for_function('!crossing&&p.vale.zone===10')
    ev('p.y=250')
    hp=ev('max()')
    tap('Trono');tap('Receber coroa');tap('Trono');tap('Voltar')
    assert ev('max()')==hp+35
    page.context.set_offline(True);page.reload()
    page.wait_for_function('last>0&&valeLayer')
    tap("Mochila")
    page.wait_for_function('suites.temas&&suites.efeitos')
    assert ev('p.ridge.crown&&p.ridge.smith===1&&p.gold===283&&p.ridge.chest&&p.ridge.wins&32') and old==ev('localStorage.elden10')
    assert not errors,errors
    print("OK • castelo, raros, migração e recarga offline")
    b.close()
