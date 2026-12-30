import {solve,element,assemble} from './solver.js';
import {pulse} from './impact.js';
import {scenarios} from './thermal.js';

export function rig({height,load,areaRatio}){
  const base=[0,1,2,3], E=200e9,alpha=12e-6;
  const mesh={nodes:[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0],[0,0,height]],
    bars:base.map(i=>[i,4,i===0?1:0]),fixed:base.flatMap(i=>[0,1,2].map(j=>[i,j])),
    materials:[1,areaRatio].map(x=>({E,area:x*.0002,yield:250e6})),loads:[[4,0,0,-load]]};
  const cold=solve(mesh),{mat,b}=element(mesh,mesh.bars[0]);
  const unit=solve({...mesh,loads:[0,4].map((id,i)=>[id,...b.slice(3*i,3*i+3).map(x=>x*E*mat.area*alpha)])});
  return {mesh,modes:modal(mesh),coldMPa:cold.members.map(x=>x.stress/1e6),
    perK:unit.members.map((x,i)=>(x.stress-(i===0?E*alpha:0))/1e6),
    apex:cold.displacement[4],apexPerK:unit.displacement[4],
    residualN:Math.max(unit.residual,cold.residual)};
}

// Each prefix contains the slots with largest deficits in one scenario.
// Superset maxima then answer every nonempty survivor query.
export function envelope(rows,m){
  const size=1<<m, cost=new Float64Array(size).fill(-Infinity);
  const source=new Int32Array(size);
  rows.forEach(({readings,peak},i)=>{
    let mask=0;
    for(const j of readings.map((_,j)=>j).sort((a,b)=>readings[a]-readings[b])){
      mask|=1<<j;
      const d=peak.value-readings[j];
      if(d>cost[mask]){cost[mask]=d;source[mask]=i;}
    }
  });
  for(let bit=1;bit<size;bit*=2){
    for(let a=1;a<size;a++){
      if(cost[a|bit]>cost[a]){cost[a]=cost[a|bit];source[a]=source[a|bit];}
    }
  }
  cost[0]=Infinity;
  return {cost,source};
}

export function study(settings){
  const {speeds,width,height,load,areaRatio}=settings;
  const valid=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
  if(!Array.isArray(speeds)||speeds.length!==8||![...speeds].every(x=>valid(x,.1,5))||
    !Number.isInteger(width)||!valid(width,1,12)||!valid(height,.5,2)||
    !valid(areaRatio,.5,2)||!valid(load,0,50000))throw new RangeError('Invalid rig or outage');
  const structure=rig(settings),factor=-structure.perK[0];
  const heat=speeds.map(v=>pulse(v,5,.45).heat);
  const rows=scenarios({heat,before:[[0,1],[2,3],[4,5],[6,7]],lags:[.15,.4,1],gap:.7,slots:16,step:.4});
  const {cost,source}=envelope(rows,16);
  function audit(indices){
    const mask=indices.reduce((a,i)=>a|(1<<i),0);
    let worst=-Infinity,start,survivor;
    for(let j=0;j<=16-width;j++){
      const kept=mask&~(((1<<width)-1)<<j);
      if(cost[kept]>worst){worst=cost[kept];start=j;survivor=kept;}
    }
    if(!survivor)return {indices,start,blind:true,error:null};
    const row=rows[source[survivor]];
    const kept=indices.filter(i=>survivor&(1<<i));
    const best=kept.reduce((a,b)=>row.readings[a]>row.readings[b]?a:b);
    const stresses=structure.coldMPa.map((x,i)=>x+row.peak.value*structure.perK[i]);
    return {indices,start,blind:false,error:worst*factor,kept,best,row,stresses,
      estimatedMPa:structure.coldMPa[0]-factor*row.readings[best]};
  }
  let optimal,blindCount=0,total=0;
  for(let i=0;i<13;i++)for(let j=i+1;j<14;j++)
    for(let k=j+1;k<15;k++)for(let l=k+1;l<16;l++){
      total++;
      const a=audit([i,j,k,l]);
      if(a.blind)blindCount++;
      else if(!optimal||a.error<optimal.error)optimal=a;
    }
  return {settings,structure,heat,cases:rows.length,total,blindCount,optimal,
    uniform:audit([0,5,10,15]),legacy:audit([6,7,8,9])};
}

// Consistent translational mass with one fixed end per bar, plus payload.
export function modal(mesh){
  const {K,free,elements}=assemble(mesh);
  const mass=50+elements.reduce((s,e)=>s+7850*e.mat.area*e.length/3,0);
  const ids=[0,1,2];
  const A=free.map(i=>free.map(j=>(K[Math.min(i,j)].get(Math.max(i,j))||0)/mass));
  const V=ids.map(i=>ids.map(j=>Number(i===j)));
  for(let sweep=0;sweep<20;sweep++){
    for(const [p,q] of [[0,1],[0,2],[1,2]]){
      if(Math.abs(A[p][q])<1e-12*Math.max(A[p][p],A[q][q]))continue;
      const angle=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]);
      const c=Math.cos(angle),s=Math.sin(angle);
      function rotate(row){
        const x=row[p],y=row[q];
        row[p]=c*x-s*y;row[q]=s*x+c*y;
      }
      A.forEach(rotate);V.forEach(rotate);
      for(const j of ids){
        const x=A[p][j],y=A[q][j];
        A[p][j]=c*x-s*y;A[q][j]=s*x+c*y;
      }
    }
  }
  return ids.map(i=>({hz:Math.sqrt(A[i][i])/(2*Math.PI),axis:V.map(row=>row[i])})).sort((x,y)=>x.hz-y.hz);
}
