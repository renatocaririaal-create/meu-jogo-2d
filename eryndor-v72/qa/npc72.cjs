const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const read=f=>fs.readFileSync(__dirname+'/../src/'+f+'.js','utf8');
const traces=[],record=(...a)=>traces.push(a),noop=()=>{};
let depth=0;
const nilo={i:1,x:660,y:326,task:"Separando cartas"};
const c={p:{x:660,vale:{moss:1}},t:.1,vw:800,ink:'black',cream:'white',shade:'shadow',
  Image:class{},millBlades:noop,tovaGesture:noop,hero:noop,glow:noop,tag:noop,
  shape:record,ellipse:record,box:record,resident:()=>nilo,
  g:{save(){depth++},restore(){depth--},translate:record,rotate:record,drawImage:noop}};
vm.runInNewContext(read('npc72')+'\n'+read('feira')+'\nthis.v=vendors;',c);
function words(){
  assert.equal(c.marketWords72(c.v[2]),'');
  for(const i of [0,2,3])assert.equal(c.villageWords72(i),'');
  return [c.marketWords72(c.v[0]),c.marketWords72(c.v[1]),c.villageWords72(1)];
}
function draw(){
  traces.length=0;
  c.drawMarketPeople();
  assert.equal(depth,0);
  return JSON.stringify(traces);
}
assert.deepEqual(words(),['','','']);
assert.equal(draw(),'[]');
c.p.vale.moss=2;
const lines=[],fair=[],town=[];
for(let stage=0;stage<=2;stage++){
  c.p.carga72=stage;
  c.p.x=660;
  const prev=JSON.stringify(c.p);
  lines.push(words());
  town.push(draw());
  assert.equal(JSON.stringify(c.p),prev);
  c.p.x=2100;
  fair.push(draw());
}
for(const list of [fair,town,...lines[0].map((_,i)=>lines.map(a=>a[i]))])assert.equal(new Set(list).size,3);
assert.match(lines[1][0],/Nilo.*Aster/);
assert.match(lines[2][2],/fornos comunitários/);
c.p.x=660;
nilo.walk=true;
assert.equal(draw(),'[]');
nilo.walk=false;nilo.task="Em casa";
assert.equal(draw(),'[]');
console.log('OK • três etapas, falas, mapa, pausa de Nilo e estado preservado');
for(const line of lines.slice(0,2).flat())assert.doesNotMatch(line,/forno|fornada|pão|comunitário/i);
nilo.task="Separando cartas";
let first=draw();
c.t+=.6;
assert.notEqual(draw(),first);
console.log('OK • pista sem destino antecipado e movimento entre quadros');
