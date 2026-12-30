// SI units. Indices start at 0. The supplied order must be a legal baseline.
function bounded(value,lo,hi) {
  if(!Number.isFinite(value)||value<lo||value>hi)throw new RangeError('Expected number in ['+lo+', '+hi+']');
}
// I(x) = x - ln(1+x); avoid subtracting nearly equal numbers near zero.
function primitive(x) {
  if(Math.abs(x)>.01)return x-Math.log1p(x);
  let y=0;
  for(let k=12;k>=2;k--)y=1/k-x*y;
  return x*x*y;
}
export function pulse(speed,mass,alpha) {
  bounded(speed,.1,5);bounded(mass,.1,50);bounded(alpha,0,1);
  const a=alpha*speed;
  if(a===0)return {speed,restitution:1,heat:0};
  if(a<1e-6){
    const loss=2*a/3-4*a*a/9;
    return {speed,restitution:1-loss,heat:mass*speed*speed*loss*(2-loss)/2};
  }
  const target=primitive(a);
  let lo=0,hi=Math.min(1,a);
  for(let i=0;i<60;i++){
    const mid=(lo+hi)/2;
    if(primitive(-mid)<target)lo=mid;else hi=mid;
  }
  const e=(lo+hi)/(2*a);
  return {speed,restitution:e,heat:mass*speed*speed*(1-e)*(1+e)/2};
}
