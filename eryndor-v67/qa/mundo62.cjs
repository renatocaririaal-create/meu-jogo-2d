const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=name=>fs.readFileSync(__dirname+'/../src/'+name+'.js','utf8');
const p={},ctx={p,clamp:(v,a,b)=>Math.max(a,Math.min(v,b))};
vm.runInNewContext(src('mundo62'),ctx);
const move=ctx.moveSky62;
for(const sign of [-1,1]){
  p.x=sign===1?60:850;p.y=343;
  for(let i=0;i<790;i++){
    move(sign,0);
    assert.equal(p.y,343);
    assert.equal(p.x,sign===1?61+i:849-i);
  }
  move(sign*999,0);assert.equal(p.x,sign===1?850:60);
}
for(let x=60;x<=850;x++){
  p.x=x;p.y=343;
  for(const sign of [-1,1]){
    move(0,999*sign);
    const h=(p.y-343)*sign;
    assert(h>=46&&h<=92);
    assert((x<=247&&h<=52)||((x-537)/354)**2+(h/102)**2<1);
    if(x===690)assert(h>80);
  }
}
const e={x:690,y:340};move(-630,-300,e);
assert.deepEqual(e,{x:60,y:297});assert.equal(p.x,850);
for(let y=261;y<=425;y++){
  let last=0;
  for(let dx=110;dx>=0;dx--){
    const h=ctx.liftSky62(690+dx,y);
    assert.equal(h,ctx.liftSky62(690-dx,y));
    assert(h>=last&&h-last<3.4);
    if(dx<=55)assert(313-h+22<=y-48);
    last=h;
  }
}
console.log('Ida e volta, 1582 bordas e movimento independente OK');
if(process.env.SKY_RENDER)render().catch(err=>{console.error(err);process.exitCode=1});
async function render(){
  const browser=await require('playwright').chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
  try{
    const page=await browser.newPage({viewport:{width:930,height:560}});
    await page.setContent('<body style="margin:0"><canvas width="1860" height="1120" id="map" style="width:930px"></canvas></body>');
    await page.addScriptTag({content:src('graficos-base').split('function oval')[0]+src('graficos-paisagem').split('function tuft')[0]+src('graficos-monstros').split('function slime')[0]+src('mundo62')+
      'g=ctx;g.scale(2,2);const p={x:685,y:343},valeFoes=[{}];'});
    const states=await page.evaluate(()=>{
      const draw=star=>{
        seed=18740;p.star62=star;paintSky62();drawSky62();
        if(g.getTransform().a!==2||g.getTransform().e!==0)throw Error('Transformação');
        return g.getImageData(1320,420,120,280).data.reduce((a,v)=>a+v,0);
      };
      const before=draw(0);valeFoes.length=0;
      return [before,draw(1),draw(2),draw(0)];
    });
    console.log(states);assert.equal(new Set(states).size,4);
    if(process.env.SKY_PREVIEW)await page.screenshot({path:process.env.SKY_PREVIEW});
    await page.emulateMedia({reducedMotion:'reduce'});
    assert(await page.evaluate(()=>{
      const snap=n=>{t=n;seed=18740;paintSky62();drawSky62();return C.toDataURL()};
      return snap(1)===snap(2);
    }));
  }finally{await browser.close()}
}
