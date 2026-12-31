"""python qa/mundo73.py URL [prefixo] em uma origem local descartável."""
import sys
from playwright.sync_api import sync_playwright

url=sys.argv[1]
prefix=sys.argv[2] if len(sys.argv)>2 else "/tmp/mundo73"
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path="/tmp/chromium")
    page=browser.new_page(viewport=dict(width=1100,height=920),reduced_motion="reduce")
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.add_init_script("localStorage.elden72=JSON.stringify({prologue:true,time:9})")
    page.goto(url)
    page.wait_for_function("last>0")
    ev=page.evaluate
    print(ev("""()=>{
      p.bruma.wins=7;p.bruma.oath=0;valeMove(4,85,400);
      brumaStep(0,0,-120);const y=p.y;brumaStep(0,6,0);
      return {lateral:y,retorno:p.y}
    }"""))
    import base64
    for zone,oath,wins,x,y,name in [
      (4,0,1,550,400,"campo"),(4,1,7,550,400,"cedro"),(4,2,7,550,400,"sol"),
      (5,0,3,96,343,"ponte"),(5,1,7,600,343,"eco"),(5,2,7,650,343,"lente")]:
        img=ev("""([zone,oath,wins,x,y,name])=>{
          Object.assign(p.bruma,{oath,wins,lastDuel:name==='eco'?-1:p.vale.days});
          p.star62=oath?2:0;valeMove(zone,x,y);
          const old=g,c=document.createElement('canvas');
          c.width=zone===4?1100:930;c.height=zone===4?920:560;
          g=c.getContext('2d');
          try{
            if(zone===4){
              g.translate(clamp(x-vw/2,0,1100-vw),clamp(y-vh*.6,0,920-vh));drawBruma();
            }else{
              paintSky62();drawSky62();for(const e of valeFoes)valeMonster(e);
              hero(x,y,blue,silver,false,true);
            }
            return c.toDataURL();
          }finally{g=old}
        }""",[zone,oath,wins,x,y,name])
        with open(prefix+"-"+name+".png","wb") as f:f.write(base64.b64decode(img.split(',')[1]))
    checks=ev("""()=>{
      let checks=0,steps=0;
      const ok=(c,label)=>{if(!c)throw Error(label+" "+[p.x,p.y,brumaTarget()]);checks++};
      const walk=(x,y)=>{
        for(let i=0;p.x!==x||p.y!==y;i++){
          if(i>1200)throw Error('bloqueio '+[p.x,p.y,x,y]);
          brumaStep(0,Math.sign(x-p.x),Math.sign(y-p.y));steps++;
        }
      };
      for(const oath of [0,1,2]){
        Object.assign(p.bruma,{oath,wins:7,lastDuel:p.vale.days});
        valeMove(4,145,400);
        for(const [x,a] of [[184,'Pousada'],[336,'Ari'],[550,''],[764,'Zel'],[916,'Pousada'],
                             [764,'Zel'],[550,''],[336,'Ari'],[184,'Pousada']]){
          walk(x,400);ok((brumaTarget()||'')===a,a);
        }
        for(const [x,d] of [[85,-1],[1015,1]]){
          walk(x,400);brumaStep(0,0,-120);ok(p.y===358,'cerca');
          brumaStep(0,-6*d,0);ok(p.y===358,'lateral');
          walk(550,358);walk(550,280);ok(brumaTarget()==='Entrar no castelo','porta');
          brumaStep(0,d*550,0);ok(p.x===550+d*274&&p.y===280,'quina');
          brumaStep(0,d,1);ok(p.y===281,'deslize');
          walk(550,322);ok(brumaTarget()==='Guilda','guilda');walk(550,400);
        }
        walk(550,630);ok(brumaTarget()!=='Câmara','degrau');
        walk(550,631);ok(brumaTarget()==='Câmara','alcance');
        walk(550,704);enterSky62();ok(crossing?.zone===5,'entrada');advanceTravel(1);
        ok(p.x===96&&brumaTarget()==='Sair','ponte');
        walk(139,343);ok(brumaTarget()==='Sair','soleira');
        walk(140,343);ok(!brumaTarget(),'fim da soleira');
        walk(635,343);ok(!nearStar62(),'fora do pedestal');
        walk(636,343);ok(nearStar62(),'pedestal');
        for(let x=60;x<=850;x++){
          for(const side of [-1,1]){
            const a={x,y:343};moveSky62(0,500*side,a);
            ok(a.y===343+side*skyHalf62(x),'borda');
            ok(x<247||((x-537)/354)**2+((a.y-343)/102)**2<=1,'fora do piso');
          }
        }
        walk(96,343);leaveSky62();advanceTravel(1);
        ok(p.vale.zone===4&&p.y===645,'retorno');
        walk(550,400);walk(99,400);ok(checkExit(-1,0)&&crossing.zone===7,'estradas');advanceTravel(1);
        roadStep(0,61,0);ok(crossing?.zone===4,'volta');advanceTravel(1);
        for(const wins of [0,1,2]){
          p.bruma.wins=wins;valeMove(4,550,704);enterSky62();ok(!crossing,'tranca');
        }
        p.bruma.wins=3;valeMove(5,210,343);const e=valeFoes[0];
        e.wind=.5;vesperStep62(e,.1);ok(e.wind>0,'combate');
        p.x=209;vesperStep62(e,.1);ok(e.wind===0,'abrigo');
      }
      return {checks,steps};
    }""")
    print(checks)
    assert not errors,errors
    browser.close()
