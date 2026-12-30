const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
for(const n of [1,2]){
 const p={x:320,y:321,watch:{resin:1},grove:n===1?3:0,temper66:0};
 let page,claims=0,returns=0;
 const c=vm.createContext({p,room:{id:1},rootHint:()=>"luzes",service(){returns++},
 dialog:(name,text,opts=[],back)=>{page={name,text,opts,back}},
 say(t){claims++;assert.match(t,n===1?/Avanço/:/Aparo/)}});
 vm.runInContext(['resina','premio66','historia66'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n'),c);
 const act=name=>page.opts.find(([s])=>name===s)[1];
 c.temperTalk66();assert.equal(page,undefined);
 c.pineGift();act('Guardar pinha')()();assert.match(page.text,/Rui/);assert.match(page.text,n===1?/Grupo/:/luzes/);
 c.temperTalk66();act('Durante a corrida')()();assert.match(page.text,/tronco/);
 act('Tentar de novo')()();act('Depois do choque')()();
 assert.match(page.text,/permanente/);assert.match(page.text,/0,2 s/);assert.match(page.text,/0,6 s/);
 page.back()();page.back();assert.equal(returns,1);assert.equal(claims,0);
 c.temperTalk66();act('Depois do choque')()();
 const take=act(n===1?'Avanço':'Aparo');
 p.y=301;assert.equal(take(),undefined);p.y=342;assert.equal(take(),undefined);p.y=320;c.room=null;take();assert.equal(claims,0);
 c.room={id:1};take()();assert.equal(p.temper66,n);assert.equal(take(),undefined);assert.equal(claims,1);
 c.temperTalk66();assert.equal(page.opts.length,0);assert.match(page.text,n===1?/bota/:/placa/);
 assert.equal(p.watch.resin,2);
}
console.log("OK • pinha, erro, dica, retorno, duas técnicas, distância, duplicata e desfechos");
