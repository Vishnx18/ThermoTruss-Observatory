# AI-assisted interview preparation
## 30 seconds
A four-reading logger can go completely silent in one outage. This study links impact heating to a structural finite element model and selects four times that minimize the worst missed compression across possible impact orders and sensor delays.
## Two minutes
Begin with the vertical equilibrium of the pyramid. Heating creates free strain in one leg, so solve an equivalent nodal load and subtract the free strain. Transfer the core temperature and delayed probe reading through the same stress slope. A consecutive blackout removes every scheduled transmission in its interval. Show the previous plan losing all readings, then compare the new plan against uniform spacing. Explain why the result applies only to synthetic inputs.
## Five minutes
Spend one minute deriving stiffness by differentiating strain energy. Use another to derive a consistent mass term and describe the degenerate triplet. In minute three discuss the contact inversion, thermal peak and probe convolution. In minute four prove the shortest-prefix identity and demonstrate the mask lookup. Close with the exhaustive comparison and explain how calibration uncertainty could dominate algorithmic error.

## Fifteen questions with answers
1. Why four bars? Three translations and four axial restraints permit self-stress.
2. What is the element stiffness? EA/L times the axial direction outer product.
3. Why an equivalent force? The eigenstrain cross term is linear in displacement.
4. Why subtract expansion? Only elastic strain produces stress.
5. Why superposition? Stiffness and boundary conditions stay fixed.
6. What is held constant on resizing? The effective thermal network, which limits interpretation.
7. Why one third of bar mass? Integrating the squared free-end shape function gives L/3.
8. Why Jacobi? Orthogonal rotations diagonalize a small symmetric matrix transparently.
9. Why compare residuals? Degenerate modes need not have identical axes.
10. What makes the probe lag? The reading relaxes toward the core with a finite time constant.
11. Why sort deficits descending? A shortest covering prefix then ends at the best surviving reading's deficit.
12. What is a blind plan? One admissible outage can remove all four readings.
13. Search time? O(RM log M + M 2^M + M choose(M,4)) after scenario generation.
14. Storage? O(RM + 2^M) for R histories and M slots with fixed pulse count.
15. Why explicit enumeration as reference? It avoids relying on the prefix proof or table implementation.

## Ten follow-ups
1. Derive a support compliance correction.
2. How would prestress alter modes?
3. Can temperature change the stress ranking?
4. What if probes saturate?
5. What if heat transfer depends on strain?
6. How would two outages change enumeration?
7. Could masks be compressed?
8. What if impact order were partially observed?
9. How would one certify a continuous timing domain?
10. What experiments distinguish lag from heat capacity?

## Five coding exercises
1. Export eigenvectors.
2. Check reaction moments.
3. Add independent packet loss.
4. Enumerate tied schedules.
5. Add a time-jitter bound.

## Five viva prompts
1. Define eigenstrain.
2. Explain static indeterminacy.
3. State the energy balance.
4. Interpret a repeated frequency.
5. Distinguish an outage from sensor noise.

## Résumé evidence options
Disclose AI assistance and specify your own verified contribution separately.
- AI-assisted structural study linked four prior portfolio components and checked 27 modal frequencies.
- AI-assisted outage planner compared 1,820 schedules over 7,560 simulated histories.
- AI-assisted verification found a 39.0% lower worst stress shortfall versus uniform timing in the default model.
