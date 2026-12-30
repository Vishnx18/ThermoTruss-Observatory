// Temperatures are excess over ambient. Cs=1, Cc=3 J/K and H=0.4 W/K.
export function kernel(G){
  const f=G/3, a=G+0.4;
  const delta=Math.hypot(a-f,2*Math.sqrt(G*f));
  const fast=(a+f+delta)/2, slow=0.4*f/fast;
  function modes({s,c}){
    const A=(f*(s-c)+fast*c)/delta;
    return [A,c-A];
  }
  function flow(state,t){
    if(t===0)return state;
    const [A,B]=modes(state);
    const x=A*Math.exp(-slow*t), y=B*Math.exp(-fast*t);
    return {s:(1-slow/f)*x+(1-fast/f)*y,c:x+y};
  }
  function peak(state,end){
    const [A]=modes(state);
    const t=state.s<=state.c?0:Math.min(end,Math.log1p(f*(state.s-state.c)/(slow*A))/delta);
    return {t,value:flow(state,t).c};
  }
  return {flow,peak,modes,slow,fast};
}

const model=kernel(.6);
export function advance(z,t,tau){
  const [a,b]=model.modes(z), k=1/tau, e=Math.exp(-k*t);
  const response=r=>Math.abs(k-r)<1e-10?k*t*e:
    k*Math.exp(-r*t)*(-Math.expm1(-(k-r)*t))/(k-r);
  return {...model.flow(z,t),y:z.y*e+a*response(model.slow)+b*response(model.fast)};
}

export function scenarios({heat,before,gap,lags,slots,step}){
  const valid=(v,l,h)=>Number.isFinite(v)&&v>=l&&v<=h;
  if(!Array.isArray(heat)||!valid(heat.length,1,8)||![...heat].every(x=>valid(x,0,100))||
    !Array.isArray(lags)||!valid(lags.length,1,3)||![...lags].every(x=>valid(x,.1,5))||
    !valid(gap,.1,3)||!Number.isInteger(slots)||!valid(slots,2,24)||!valid(step,.1,1)||!Array.isArray(before))
    throw new RangeError('Invalid heat, timing, lag or constraints');
  const need=heat.map(()=>0);
  for(const pair of before){
    if(!Array.isArray(pair)||pair.length!==2||![...pair].every(i=>Number.isInteger(i)&&valid(i,0,heat.length-1)))
      throw new RangeError('Invalid edge');
    need[pair[1]]|=1<<pair[0];
  }
  const rows=[];
  function visit(order,mask,state,peak,tau){
    for(let i=0;i<heat.length;i++){
      if((mask&(1<<i))||(need[i]&~mask))continue;
      const post={...state,s:state.s+heat[i]},path=[...order,i];
      const last=path.length===heat.length;
      const p=model.peak(post,last?Infinity:gap);
      const winner=p.value>peak.value?{value:p.value,time:order.length*gap+p.t}:peak;
      if(!last)visit(path,mask|(1<<i),advance(post,gap,tau),winner,tau);
      else{
        const readings=Array.from({length:slots},(_,j)=>advance(post,j*step,tau).y);
        rows.push({order:path,tau,peak:winner,readings});
      }
    }
  }
  for(const tau of lags)visit([],0,{s:0,c:0,y:0},{value:0,time:0},tau);
  if(!rows.length)throw new RangeError('Cyclic precedence');
  return rows;
}
