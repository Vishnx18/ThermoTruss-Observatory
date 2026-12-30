# Mathematical formulation

## From impact to probe
For speed $v$, let $a=0.45v$ with the coefficient in s/m. The adopted restitution model equates the loading and restitution integrals of $x/(1+x)$, whose primitive is $I(x)=x-\ln(1+x)$. Solve $I(-ae)=I(a)$ by 60 bisections in $ae\in[0,\min(1,a)]$. Monotonicity gives one root. Heat input is the full kinetic loss $Q=5v^2(1-e^2)/2$ J for a 5 kg striker. This is an assumed heat partition.

Start at ambient. Surface and core capacities are 1 and 3 J/K. Cooling to ambient is 0.4 W/K and internal conductance 0.6 W/K. Only the surface jumps by $Q/C_s$. For rises in kelvin and time in seconds,

$$\dot s=-s+0.6c,\quad \dot c=0.2(s-c),\quad \tau\dot y=c-y.$$

Adding weighted balances leaves only ambient loss. Eliminating the surface gives $\ddot c+1.2\dot c+0.08c=0$. For positive rates $l<r$ solving $x^2-1.2x+0.08=0$, the core is $Ae^{-lt}+Be^{-rt}$ with $A=(\dot c_0+rc_0)/(r-l)$ and $B=c_0-A$. A positive initial slope peaks at $\ln(1+\dot c_0/(lA))/(r-l)$ clipped to the next event. Otherwise take the start. Include infinite cooldown. For $k=1/\tau$, integrating each exponential mode against the probe kernel adds its amplitude times $k(e^{-at}-e^{-kt})/(k-a)$ for rate $a$, plus initial probe memory $y_0e^{-kt}$ once. Use expm1 and the limit $kte^{-kt}$ near collision. The stable modes avoid an integration step restriction.

## From temperature to stress
Legs join four fixed corners $(\pm1,\pm1,0)$ m to the free apex $(0,0,h)$. Each element has direction row $b=[-n,n]$, length $L$, area $A_e$ and modulus $E=200$ GPa. Assume the core temperature acts as a uniform prescribed eigenstrain only on A. For $\alpha=12\times10^{-6}$ per K,

$$U_e=\tfrac12 EA_e L (bu/L-\alpha c_e)^2.$$

Stationarity with external work gives $K_e=EA_e b^Tb/L$ and thermal right side $EA_e\alpha c_e b^T$ in newtons. Assemble, eliminate fixed degrees and solve separately for mechanical and unit thermal loads. Subtract free expansion from total strain for stress $\sigma_e=E(bu/L-\alpha c_e)$. The default symmetric apex displaces vertically under load P, so each cold axial force is $-P\sqrt{3}/4$. The single redundant self-stress direction is proportional to $(1,-1,1,-1)$. Projecting unit expansion onto it gives leg A slope $-E\alpha/4=-0.6$ MPa/K. Reaction balance and the reduced residual diagnose implementation errors.

## Robust sample selection
Let $D_{ij}=g(P_i-y_{ij})$ where $g$ is the positive magnitude of A's slope and $P_i$ is the continuous peak core rise for case i. For survivor set S, missed compression is $\min_{j\in S}D_{ij}$. Empty sets are infeasible. For each row sort deficits descending. Assign every prefix mask its last deficit, retaining the largest assignment and case ID. A superset maximum transform passes each value to masks missing one bit, sweeping each bit once.

For any nonempty S, the shortest prefix containing S ends at its smallest deficit. Larger prefixes cannot improve it. Thus the transformed value is exactly the maximum over cases of the minimum over S, including ties. Multiplication by positive g commutes with these operations. Delete each possible blackout mask from every four-slot schedule, maximize the lookup over starts and minimize across schedules. This needs no contiguous threshold assumption.

For R scenarios and M slots the table costs $O(RM\log M+M2^M)$ time and $O(RM+2^M)$ space including readings. Schedule search adds $O(M {M\choose4})$ time. Precedence enumeration can grow factorially. M is fixed at 16. The discrete optimum does not bound off-grid performance.

## Free vibration
The same mesh supplies the unloaded tangent stiffness. Linear translational interpolation with one end fixed integrates squared shape function to one third of length. Thus each free direction has mass $m=50+\sum_e 7850 A_e L_e/3$ kg. Solve $K_{ff}v=m\omega^2 v$ with cyclic Jacobi rotations of the symmetric three by three matrix. In each plane choose $2\theta=\operatorname{atan2}(2a_{pq},a_{qq}-a_{pp})$ to annihilate the off-diagonal entry. Skip relative entries below 1e-12 and cap at 20 sweeps. Return unit axes and $f=\omega/(2\pi)$. The default symmetry gives a triple frequency of 120.601 Hz. Eigenvectors within repeated spaces are nonunique. The vibration calculation excludes geometric stiffness and thermal prestress.
