import {study,rig,envelope} from '../src/heat.js';
import {solve} from '../src/solver.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const s=JSON.parse(readFileSync('examples/startup.json')),r=study(s);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('uniform geometry',()=>{near(r.structure.coldMPa[0],-12.5*Math.sqrt(3));near(r.structure.perK[0],-.6)});
test('free equilibrium',()=>assert.ok(r.structure.residualN<1e-8));
test('mechanism',()=>assert.throws(()=>solve({...r.structure.mesh,fixed:[]})));
test('thermal redistribution',()=>near(r.structure.perK.reduce((a,b)=>a+b),0));
test('unloaded',()=>near(rig({...s,load:0}).coldMPa[0],0));
test('enumeration',()=>{assert.equal(r.total,1820);assert.equal(r.cases,7560);assert.equal(r.blindCount,13)});
test('witness',()=>near(r.optimal.estimatedMPa-r.optimal.stresses[0],r.optimal.error));
test('blind baseline',()=>assert.ok(r.legacy.blind&&r.legacy.error===null));
test('regression',()=>near(r.optimal.error,.393273601346021));
test('arbitrary disconnected traces',()=>{
 const rows=[[3,1,5,2],[4,2,1,6],[1,5,3,1]].map(readings=>({readings,peak:{value:6}}));
 const {cost}=envelope(rows,4);
 for(let i=1;i<16;i++)near(cost[i],Math.max(...rows.map(z=>6-Math.max(...z.readings.filter((_,j)=>i&(1<<j))))));
});
test('longer outages',()=>{
 let prev=0;
 for(let width=1;width<=12;width++){
  const z=study({...s,width});
  assert.ok(z.optimal.error>=prev-1e-10&&z.optimal.error<=z.uniform.error+1e-10);
  prev=z.optimal.error;
 }
});
for(const [k,x] of Object.entries({load:-1,height:NaN,areaRatio:0,width:2.5,speeds:[3]}))
 test('reject '+k,()=>assert.throws(()=>study({...s,[k]:x}),RangeError));
test('CLI round trip and error',()=>{
 assert.deepEqual(JSON.parse(execFileSync(process.execPath,['src/cli.js'])),r);
 assert.equal(spawnSync(process.execPath,['src/cli.js','package.json']).status,1);
});
test('bundle controls and export',async()=>{
 const html=readFileSync('dist/index.html','utf8');
 const fields=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
 fields.mode.value='optimal';fields.width.value=4;fields.height.value=1;fields.areaRatio.value=1;
 let blob;
 runInNewContext(html.split('<script type="module">')[1].split('</script>')[0],{
 document:{getElementById:k=>fields[k],createElement:()=>({click(){}})},Blob,
 URL:{createObjectURL:b=>{blob=b;},revokeObjectURL(){}},setTimeout:f=>f()
 });
 assert.match(fields.peak.textContent,/0.393/);
 fields.mode.value='legacy';fields.mode.onchange();assert.match(fields.peak.textContent,/lost/);
 fields.save.onclick();assert.equal(JSON.parse(await blob.text()).cases,7560);
});
test('symmetric modal triplet',()=>{
 const mass=50+4*7850*.0002*Math.sqrt(3)/3;
 for(const m of r.structure.modes)near(m.hz,Math.sqrt(4*4e7/(3*Math.sqrt(3)*mass))/(2*Math.PI));
});
test('asymmetric mode orthogonality',()=>{
 const modes=rig({...s,areaRatio:2,height:.5}).modes;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)near(modes[i].axis.reduce((v,x,k)=>v+x*modes[j].axis[k],0),Number(i===j));
});
