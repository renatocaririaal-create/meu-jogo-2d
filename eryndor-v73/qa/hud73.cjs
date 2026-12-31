const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const p={vale:{zone:4,days:4},x:550,y:322,hp:100,lv:1,star62:2,sinal73:0};
let menu;
const c={p,t:1,drill69:null,crossing:false,max:()=>100,dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
  clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),keys:{},held:false,fx:[],followCompanion(){},$:()=>({}),
  roadMap(){},ridgeGuide(){},dialog:(title,html)=>menu=html};
vm.runInNewContext(["serra","sentinelas","duelo62","observatorio62","bruma","janelas73","cora62","hud62"]
  .map(n=>fs.readFileSync("src/"+n+".js","utf8")).join("\n"),c);
const b=p.bruma;
Object.assign(b,{wins:7,lights:3});
c.spawnBruma();
const dirs={"↑":[0,-4],"↓":[0,4],"←":[-4,0],"→":[4,0]};
let routes=0,marks=0;
for(const oath of [1,2])for(const stage of [0,1]){
  b.oath=oath;p.sinal73=stage;
  const cedro=(oath===1)===!!stage,name=cedro?"Cedro":"Sol",x=cedro?184:916;
  p.vale.zone=10;
  p.x=550;p.y=502;
  assert.match(c.castleGoal62(),stage?/Saia do castelo/:/Biblioteca ↖/);
  p.x=340;p.y=320;
  assert.match(c.castleGoal62(),stage?/Saída ↓/:/Leia a carta/);
  c.castleGuide62();assert.ok(menu.includes("pousada de "+name));
  p.drill69=1;assert.match(c.castleGoal62(),/prêmio/);p.drill69=0;
  p.vale.zone=4;
  c.guideBruma62();assert.ok(menu.includes("pousada de "+name));
  assert.match(menu,/horizontal ou só na vertical/);
  assert.doesNotMatch(menu,/chaminé|pinheiros|outro círculo/i);
  for(const sx of [276,550,824,1100-x,85,1015])for(const sy of [282,345,358,395,704]){
    if(sy<358&&(sx<276||sx>824))continue;
    p.x=sx;p.y=sy;
    for(let i=0;i<360;i++){
      const goal=c.brumaLabel().split("</small>")[1];
      assert.ok(goal.length<=21);
      if(c.pousada73()===(cedro?1:2)){
        assert.equal(goal,stage?"Transmita o sinal":"Descubra o sinal");routes++;break;
      }
      assert.ok(goal.includes(name));
      const from=[p.x,p.y];
      c.brumaStep(.04,...dirs[goal.at(-1)]);
      assert.notDeepEqual([p.x,p.y],from,goal+" bloqueada em "+from);
      assert.ok(i<359,"rota em ciclo");
    }
  }
}
p.sinal73=2;p.x=550;p.y=680;
assert.match(c.brumaRoute62(),/20% de XP base/);
assert.match(c.fieldGoal62(),/duelo/);b.lastDuel=4;assert.match(c.fieldGoal62(),/paz/);
b.lastDuel=3;p.vale.zone=5;c.spawnBruma();
const e=c.valeFoes[0];
Object.assign(e,{tx:540,ty:343,wind:.4});
for(const slope of [-.42,.42,0,null]){
  Object.assign(e,{line:!!slope,slope73:slope,cross73:slope===null,radius:slope===null?48:55});
  for(let dx=-90;dx<=90;dx+=2)for(let dy=-90;dy<=90;dy+=2){
    p.x=e.tx+dx;p.y=e.ty+dy;
    const goal=c.skyGoal62();
    assert.ok(goal.length<=21);
    assert.match(goal,c.vesperSafe73(e)?/fora/:e.line?/Faixa/:e.cross73?/X.*reto/:/círculo/);marks++;
  }
}
e.wind=0;e.phase=2;assert.match(c.skyGoal62(),/A seguir · X/);
console.log(routes+" rotas completas e "+marks+" avisos conferidos");
e.phase=0;e.openUntil=2;assert.match(c.skyGoal62(),/45%/);
c.t=2;assert.match(c.skyGoal62(),/faixa/);
p.x=209;assert.match(c.skyGoal62(),/Eco de Vésper/);
p.vale.zone=10;p.x=325;p.y=350;assert.match(c.castleGoal62(),/Releia/);
(async()=>{
 const read=f=>fs.readFileSync(__dirname+"/../src/"+f,"utf8");
 const browser=await require("playwright").chromium.launch({executablePath:process.env.CHROMIUM||(fs.existsSync("/tmp/chromium")?"/tmp/chromium":undefined),args:["--no-sandbox"]});
 try{
   const page=await browser.newPage(),errors=[];
   page.on("pageerror",e=>errors.push(e.message));
   const html=read("pagina.html").replace("/* ESTILOS */",()=>read("interface.css")).replace("/* CODIGO */",()=>read("ordem.txt").trim().split(/\r?\n/).map(read).join("\n"));
   await page.route("**/*",r=>r.request().isNavigationRequest()?r.fulfill({contentType:"text/html",body:html}):r.abort());
   await page.goto("http://localhost/");
   const rows=await page.evaluate(()=>{
     Object.assign(p.bruma,{oath:1,wins:7,lights:3,lastDuel:-1});
     Object.assign(p,{star62:2,x:550,y:502,hp:100});
     const out=[];
     function inspect(){
       document.querySelector("#task").click();
       out.push([valeLabel(),document.querySelector("#card").textContent]);
     }
     for(const [zone,stage] of [[10,0],[4,0],[4,1],[4,2]]){
       p.vale.zone=zone;p.sinal73=stage;inspect();
     }
     p.vale.zone=5;spawnBruma();
     const foe=valeFoes[0];
     Object.assign(foe,{wind:.5,tx:p.x,ty:p.y,line:true,slope73:.42});inspect();
     Object.assign(foe,{line:false,cross73:true,radius:48});inspect();
     p.x+=48;inspect();
     return out;
   });
   assert.deepEqual(errors,[]);
   for(const [i,re] of [/Biblioteca/,/Sol/,/Cedro/,/duelo/i,/Faixa diagonal/,/X · siga reto/,/Fique fora/].entries())assert.match(rows[i][0],re);
   for(const [i,re] of [/pousada de Sol/,/pousada de Sol/,/pousada de Cedro/,/20% de XP base/,/faixa diagonal.*X/].entries())assert.match(rows[i][1],re);
   await page.goto("about:blank");
   await page.setContent('<style>'+read("interface.css")+'</style><div id="hud"><button id="task"></button></div>');
   for(const [width,height] of [[320,568],[375,320],[412,320],[447,320],[448,320],[480,320],[568,320],[768,1024],[1366,768]]){
     await page.setViewportSize({width,height});
     const metrics=await page.evaluate(list=>list.map(([label])=>{
       const el=document.querySelector("#task");el.innerHTML=label;
       return {h:el.offsetHeight,cut:el.scrollWidth>el.clientWidth||el.scrollHeight>el.clientHeight};
     }),rows);
     const h=Math.max(...metrics.map(m=>m.h));console.log(width,height,h,rows.filter((r,i)=>metrics[i].h>60).map(r=>r[0]));
     assert.ok(h<=60&&!metrics.some(m=>m.cut));
   }
 }finally{await browser.close()}
})();
