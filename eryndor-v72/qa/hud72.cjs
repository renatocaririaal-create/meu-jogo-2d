const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');
const p={x:2000,y:318,vale:{zone:1,moss:2,fair:2}},nilo={x:660,y:320,name:'Nilo'};
const c={p,t:2,vendors:[{x:2000,y:318,name:'Bram'}],resident:()=>nilo,valeTarget:()=>p.carga72===1?{i:1}:c.vendors[0],
  dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),valeFoes:[],windHint65:()=>'',schoolHint:()=>'',raviHint67:()=>'',senaHint60:()=>'',hasWin:()=>false};
vm.runInNewContext([read('hud72.js'),read('vale.js').slice(read('vale.js').indexOf('function valeLabel()')),read('feira.js').match(/function fairGoal[\s\S]*?\n}/)[0],read('hud62.js').match(/function bearing62[\s\S]*?\n}/)[0]].join('\n'),c);
const labels=[],label=()=>{const s=c.valeLabel();labels.push(s);return s};
assert.match(label(),/Fale com Bram/);
assert.match(c.moonGoal72(true),/Retire/);
p.carga72=1;assert.match(label(),/Nilo em Aster ←/);
p.x=660;assert.match(label(),/Fale com Nilo/);
const target=c.valeTarget;c.valeTarget=()=>({cart:true});assert.doesNotMatch(label(),/Fale/);c.valeTarget=target;
nilo.y=388;assert.doesNotMatch(label(),/Fale/);
nilo.y=409;assert.match(label(),/↓/);
for(const fn of ['schoolHint','windHint65','raviHint67','senaHint60']){
 c[fn]=()=>'prioridade';assert.match(c.valeLabel(),/prioridade/);c[fn]=()=>'';
}
p.x=2000;p.carga72=2;assert.match(label(),/entregue/);
p.vale.moss=0;assert.doesNotMatch(label(),/\d/);
p.x=2810;const foe={x:p.x,y:340,hp:5,wind:1,tx:p.x,ty:p.y,radius:46};c.valeFoes.push(foe);
for(const move of ['Esporos','Bote','Raízes','Abalo']){
 foe.move72=move;assert.ok(label().includes(move));
}
Object.assign(foe,{tx:p.x+68,ty:p.y,radius:68});assert.match(label(),/Fique fora/);
foe.tx--;assert.match(label(),/Recue mais/);
foe.wind=0;foe.open=3;assert.match(label(),/\+15/);c.t=3;assert.doesNotMatch(label(),/\+15/);
(async()=>{
 const browser=await require('playwright').chromium.launch({executablePath:process.env.CHROMIUM||(fs.existsSync('/tmp/chromium')?'/tmp/chromium':undefined),args:['--no-sandbox']});
 try{
 const page=await browser.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const html=read('pagina.html').replace('/* ESTILOS */',()=>read('interface.css')).replace('/* CODIGO */',()=>read('ordem.txt').trim().split(/\r?\n/).map(read).join('\n'));
 await page.route('**/*',route=>route.request().isNavigationRequest()?route.fulfill({contentType:'text/html',body:html}):route.abort());
 await page.goto('http://localhost/');
 const results=await page.evaluate(()=>{
   Object.assign(p.vale,{zone:1,moss:2,fair:2,victories:112});
   Object.assign(p,{x:2000,y:318,carga72:0,routeKey:null});
   const rows=[];
   for(const stage of [0,1,2]){
     p.carga72=stage;
     document.querySelector('#task').click();
     rows.push([valeLabel(),document.querySelector('#card').textContent.match(/Rota da Lua • [^.]*(?:em Aster\.|Feira da Lua\.|✓)/)?.[0]]);
   }
   return rows;
 });
 console.log(results,errors);
 assert.deepEqual(errors,[]);
 for(const [i,re] of [/Retire o manifesto/,/Leve o manifesto/,/Manifesto entregue/].entries())assert.match(results[i][1],re);
 assert.match(results[0][0],/Fale com Bram/);assert.match(results[1][0],/Nilo em Aster ←/);
 await page.goto('about:blank');
 await page.setContent('<style>'+read('interface.css')+'</style><div id="hud"><button id="task"></button></div>');
 for(const [width,height] of [[320,568],[375,320],[412,320],[480,320],[568,320],[768,1024],[1366,768]]){
  await page.setViewportSize({width,height});
  const metrics=await page.evaluate(list=>list.map(html=>{
   const el=document.querySelector('#task');el.innerHTML=html;
   return {html,h:el.offsetHeight,cut:el.scrollWidth>el.clientWidth||el.scrollHeight>el.clientHeight};
  }),labels);
  const highest=metrics.sort((a,b)=>b.h-a.h)[0];console.log(width,highest);
  assert.ok(highest.h<=60);assert.ok(!metrics.some(m=>m.cut));
 }
 }finally{await browser.close()}
})()
