# From a warm bar to a telemetry decision
Prerequisites include direction cosines, energy differentiation, exponential decay, symmetric matrices and binary sets. A warm free bar lengthens without axial stress. Restraint forces compatibility, so only the elastic portion of extension generates stress.

## 30 minutes
1. Minutes 0–6. Sketch the four inclined legs. Balance the vertical components of equal forces. Check the cold value in the viewer. Differentiate the strain energy in THEORY.md to find the thermal right side.
2. Minutes 6–12. Follow rig in src/heat.js. The first solve uses the applied force. The second applies the equivalent expansion load. Identify the subtraction that prevents counting free expansion as stress. Trace modal from reduced stiffness through the Jacobi sweeps.
3. Minutes 12–18. Trace a speed through pulse in impact.js and scenarios in thermal.js. The probe keeps memory through every impact. Ask why recording only the final event misses the core peak.
4. Minutes 18–25. In envelope, sort deficits 5, 2, 4 into slot order 0, 2, 1. The prefix containing slots 0 and 2 gives 4. Delete slot 2 and only 5 remains. Verify this reasoning on a disconnected row.
5. Minutes 25–30. Compare the Day 010 plan with the new plan at width four. Double leg A area and explain why another leg may carry more compression. A rig engineer could use this experiment to challenge an acquisition plan before a test.

## Practice and debugging
Avoid confusing grid slots with seconds, axial stress with temperature, or a missing record with zero stress. Temporarily remove the thermal strain subtraction and inspect the symmetry test. Explain its failure, then restore the term.

Quiz — Which supports move? What does an outage remove? Why can modal axes rotate at repeated frequencies? Check the fixed list, masked slots and nonunique eigenspace in THEORY.md.

Personal extensions pending — implement support springs, expose mode-shape projections and model two outages. Continue with the OpenFAST and sensor scheduling references in docs/Report.md.
