"""No shared solver code. Matrix exponential, root brackets and exhaustive deletion."""
import json,subprocess,itertools
from pathlib import Path
import numpy as np
from scipy.linalg import expm
cfg=json.loads(Path('examples/startup.json').read_text())
from scipy.optimize import brentq
def energy(v):
    a=.45*v
    b=brentq(lambda x:-x-np.log1p(-x)-a+np.log1p(a),0,.999999,xtol=1e-15)
    return 2.5*v*v*(1-(b/a)**2)
cfg.update(heat=list(map(energy,cfg['speeds'])),gap=.7,step=.4,lags=[.15,.4,1],before=[(i,i+1) for i in range(0,8,2)])
orders=np.array([p for p in itertools.permutations(range(8))
                 if all(p.index(i)<p.index(j) for i,j in cfg['before'])])
assert len(orders)==2520
M=np.array([[-1,.6],[.2,-.2]])
scale=np.sqrt([1,3])
w,V=np.linalg.eigh(scale[:,None]*M/scale)
z=np.zeros((len(orders),2))
peak=np.zeros(len(orders))
for j in range(8):
    z[:,0]+=np.array(cfg['heat'])[orders[:,j]]
    def at(t):
        return (((z*scale)@V)*np.exp(t[:,None]*w))@V.T/scale
    hi=np.full(len(z),100. if j==7 else cfg['gap'])
    if j==7: assert np.all(at(hi)[:,0]<at(hi)[:,1])
    lo=hi*0
    for _ in range(48):
        mid=(hi+lo)/2
        s,c=at(mid).T
        lo,hi=np.where(s>c,mid,lo),np.where(s>c,hi,mid)
    peak=np.maximum(peak,at(lo)[:,1])
    z=z@expm(M*cfg['gap']).T
values=[]
for tau in cfg['lags']:
    A=np.array([[-1,.6,0],[.2,-.2,0],[0,1/tau,-1/tau]])
    u=np.zeros((len(orders),3))
    for j in range(8):
        if j:u=u@expm(A*cfg['gap']).T
        u[:,0]+=np.array(cfg['heat'])[orders[:,j]]
    values.append(np.array([(u@expm(A*i*cfg['step']).T)[:,2] for i in range(16)]))
Y=np.hstack(values)
P=np.tile(peak,len(values))
r=json.loads(subprocess.check_output(['node','src/cli.js']))
# Dense apex equilibrium with an independent compatibility matrix.
N=np.array([[1,1,1],[-1,1,1],[-1,-1,1],[1,-1,1]])/np.sqrt(3)
B=N/np.sqrt(3)
strain=np.array([12e-6,0,0,0])
K=N.T@B*4e7
u=np.linalg.solve(K,4e7*N.T@strain)
perK=2e5*(B@u-strain)
cold=2e5*B@np.linalg.solve(K,[0,0,-10000])
assert np.allclose(perK,r['structure']['perK'],atol=1e-11,rtol=0)
assert np.allclose(cold,r['structure']['coldMPa'],atol=1e-11,rtol=0)
def score(ids):
    worst=0
    for start in range(13):
        keep=[j for j in ids if not start<=j<start+4]
        if not keep:return float('inf')
        worst=max(worst,np.max(P-Y[keep].max(axis=0)))
    return float(-perK[0]*worst)
scores=[(score(ids),ids) for ids in itertools.combinations(range(16),4)]
best,ids=min(scores)
baseline=score([0,5,10,15])
blind=sum(not np.isfinite(x) for x,_ in scores)
assert blind==r['blindCount'] and r['legacy']['blind']
err=max(abs(best-r['optimal']['error']),abs(best-score(r['optimal']['indices'])),abs(baseline-r['uniform']['error']))
assert err<1e-10
from scipy.linalg import eigh
js="""import {rig} from './src/heat.js';
console.log(JSON.stringify([.5,1,2].flatMap(height=>[.5,1,2].map(areaRatio=>rig({height,areaRatio,load:10000})))));"""
rigs=json.loads(subprocess.check_output(['node','--input-type=module','-e',js]))
modal_error=residual=0.
for (h,a),rig in zip(itertools.product([.5,1,2],repeat=2),rigs):
    length=np.sqrt(2+h*h)
    n=N*np.sqrt(3)*[1,1,h]/length
    areas=.0002*np.array([a,1,1,1])
    stiffness=n.T@np.diag(2e11*areas/length)@n
    mass=np.eye(3)*(50+7850*areas.sum()*length/3)
    freq=np.sqrt(eigh(stiffness,mass,eigvals_only=True))/(2*np.pi)
    for mode,ref in zip(rig['modes'],freq):
        u=np.array(mode['axis'])
        modal_error=max(modal_error,abs(mode['hz']-ref))
        residual=max(residual,np.linalg.norm(stiffness@u-(2*np.pi*mode['hz'])**2*mass@u)/np.linalg.norm(stiffness@u))
assert modal_error<1e-8 and residual<1e-9
print(json.dumps(dict(scenarios=len(P),schedules=len(scores),windows=13,blind=blind,indices=ids,optimal_MPa=best,uniform_MPa=baseline,max_error_MPa=err,modal_cases=27,max_Hz_error=modal_error,relative_residual=residual),indent=2))
