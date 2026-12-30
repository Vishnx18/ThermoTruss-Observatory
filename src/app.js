import {study} from './heat.js';
const el=id=>document.getElementById(id);
let result;
function update(){
 try{
  const cfg={...defaults};
  for(const id of ['width','height','areaRatio'])cfg[id]=Number(el(id).value);
  result=study(cfg);
  const {optimal,uniform,legacy,structure:s}=result;
  const a=result[el('mode').value], f=i=>(i*.4).toFixed(1);
  el('modes').textContent=s.modes.map(m=>m.hz.toFixed(2)+' Hz').join(' · ');
  el('count').textContent=cfg.width;
  el('message').textContent=result.blindCount+' of 1,820 schedules can lose all readings. The outage planner keeps at least one.';
  el('chart').innerHTML=[['Outage planner',optimal],['Uniform',uniform],['Day 010',legacy]].map(([name,z])=>name+'<strong>'+(z.blind?'No data':z.error.toFixed(3)+' MPa')+'</strong><i><div style="width:'+(z.blind?0:100*z.error/Math.max(uniform.error,legacy.error||0))+'%"></div></i>').join('');
  el('path').innerHTML=a.indices.map(i=>'<span class="'+(i===a.best?'hot':'')+'">'+f(i)+'</span>').join('');
  el('details').textContent='Outage covers '+f(a.start)+' to '+f(a.start+cfg.width-1)+' s, inclusive.';
  el('peak').textContent=a.blind?'All four readings lost':'Missed '+a.error.toFixed(3)+' MPa';
  const x=i=>48+i*35,base=-s.coldMPa[0],y=v=>230-22*v;
  let grid='';
  for(let j=0;j<=4;j++)grid+='<path d="M48 '+y(2*j)+'h525" stroke="#466377"/><text x="0" y="'+(y(2*j)+5)+'">'+(base-2*j*s.perK[0]).toFixed(1)+'</text>';
  for(let j=0;j<=15;j+=3)grid+='<text x="'+x(j)+'" y="265" text-anchor="middle">'+f(j)+'s</text>';
  grid+='<rect fill="#ffab6833" x="'+(x(a.start)-16)+'" y="20" width="'+(35*cfg.width-3)+'" height="210"/>';
  if(!a.blind)grid+='<path d="M48 '+y(a.row.peak.value)+'h525" stroke="white" stroke-dasharray="6 5"/><polyline stroke="#62efcc" stroke-width="3" fill="none" points="'+a.row.readings.map((v,i)=>x(i)+','+y(v)).join(' ')+'"/>';
  el('plot').innerHTML='<svg viewBox="0 0 610 280" fill="#cde2ed">'+grid+a.indices.map(i=>'<circle cx="'+x(i)+'" cy="'+(a.blind?230:y(a.row.readings[i]))+'" r="7" stroke="#10293b" fill="'+(a.kept?.includes(i)?'#62efcc':'#ffab68')+'"/>').join('')+'</svg>';
  const points=s.mesh.nodes.map(([u,v,w])=>[265+140*u-75*v,184+24*u+45*v-75*w]);
  el('rig').innerHTML='<svg viewBox="0 0 530 277">'+points.slice(0,4).map(([u,v],i)=>'<path d="M'+u+' '+v+'L'+points[4].join(' ')+'" stroke="'+(i?'#28768a':'#d66619')+'" stroke-width="'+(i?6:6*Math.sqrt(cfg.areaRatio))+'"/><text x="'+u+'" y="'+(v+19)+'">'+'ABCD'[i]+'</text>').join('')+'</svg>';
  el('members').innerHTML=a.blind?'No stress estimate. Markers show times only.':'<table><tr><th>Leg</th><th>Cold MPa</th><th>Peak-time MPa</th></tr>'+a.stresses.map((v,i)=>'<tr><td>'+'ABCD'[i]+'</td><td>'+s.coldMPa[i].toFixed(3)+'</td><td>'+v.toFixed(3)+'</td></tr>').join('')+'</table>';
  el('order').textContent=a.blind?'':a.row.order.join(' → ')+' · lag '+a.row.tau+' s · estimated A stress '+a.estimatedMPa.toFixed(3)+' MPa';
  el('save').disabled=false;
 }catch(e){el('message').textContent=e.message;el('save').disabled=true;}
}
for(const id of ['width','height','areaRatio','mode'])el(id).onchange=update;
el('save').onclick=()=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}));
  a.download='truss.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
update();
