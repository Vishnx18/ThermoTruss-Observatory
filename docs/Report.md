---
title: "ThermoTruss Observatory"
subtitle: "December 2026 | Structural mechanics flagship | Day 011"
author: "Vishnu Karthick Pandian C · AI-assisted portfolio study"
geometry: margin=25mm
---

## Abstract
A single communication outage can erase an entire four-reading plan. A coupled impact, thermal and structural simulation finds a schedule with a worst missed compressive stress of 0.393 MPa compared with 0.645 MPa for equal spacing.

## Engineering question
A test engineer has room for only four readings during cooldown. Can the plan remain informative when a run of consecutive slots disappears? Previous work in this portfolio considered single losses. Existing structural solvers and sensor scheduling studies motivate separating stress prediction from the survival of evidence.

## Experimental design
A 10 kN downward load acts at the apex of a square support 2 m across and 1 m high. All four bars have area 200 square millimetres. Eight simulated impacts arrive 0.7 s apart. Each even ID must precede its odd partner, giving 2,520 orders. Three probe time constants of 0.15, 0.4 and 1 s give 7,560 rows. Select four of 16 slots starting at shutdown, spaced on a 0.4 s grid. One outage removes four adjacent grid positions regardless of whether they were selected.

## Decision and interpretation
Select 2.0, 2.8, 3.6 and 4.4 s. The modeled worst shortfall drops by 39.0 percent relative to 0, 2, 4 and 6 s. Day 010 clustered measurements from 2.4 to 3.6 s, so the entire record can disappear. The optimizer compares the highest surviving estimate against the true peak for the same history. Its witness need not maximize absolute stress across histories.

## Sensitivity and limits
Increasing outage width from one to six slots increases the optimized deficit from 0.257 to 0.498 MPa. Doubling the heated area reduces the default deficit to 0.225 MPa while redistributing compression to other legs. This is a mechanical sensitivity experiment with fixed thermal parameters. An actual design needs a calibrated thermal mass and heat partition. Dynamic contact loads, bending, buckling, support compliance, sensor bias and repeated outages are excluded. Next, couple measured thermal expansion and support flexibility and test peak timing against a physical rig.

## References
- [SciPy matrix exponential](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.expm.html)
- [Sensor scheduling under packet drops](https://mural.maynoothuniversity.ie/id/eprint/11464/1/SD-Sensor-2017.pdf)
- [OpenFAST structural modelling](https://github.com/OpenFAST/openfast/blob/main/docs/source/user/subdyn/theory.rst)
- [Component manifest and comparisons](https://github.com/Vishnx18/ThermoTruss-Observatory/blob/main/NOVELTY.md)

## Mechanical and numerical methods
The finite element assembly adds the equivalent expansion load EA times free strain along the heated bar. Recover the stress by subtracting free strain from total strain. One cold solve and one unit-temperature solve give all histories by superposition. For the symmetric fixture the static compression magnitude starts at 21.651 MPa and rises by 0.6 MPa per kelvin in A. An unloaded modal analysis of the same structure with 50 kg apex mass yields three equal frequencies of 120.601 Hz.

The heat model propagates surface, core and probe temperatures analytically between impacts. A superset maximum transform tabulates the worst deficit for each surviving subset. Each blackout becomes a mask deletion and one lookup. Complete derivations, stability and complexity analysis accompany this report in THEORY.md.

## Independent replication
A separate Python implementation uses dense equilibrium, Brent root finding, matrix exponentials and explicit deletion across all 1,820 schedules and 13 possible blackout starts. The optimizer agreed within 5e-15 MPa. Across 27 modes the maximum frequency discrepancy was below 3e-14 Hz. On Linux AMD EPYC 9V74 with Node 24.24.0 the median of 21 warmed full studies was 56.443 ms. Peak process memory was 257,204 KiB. These figures quantify numerical agreement and execution cost only.
