# Component interfaces
~~~mermaid
flowchart TD
  Speed --> Impact
  Impact -->|J| Thermal
  Thermal -->|K| Probe
  Thermal -->|Peak K| Deficits
  Probe --> Deficits
  Geometry --> FEM
  FEM -->|MPa per K| Deficits
  Deficits --> SupersetMax
  SupersetMax --> Blackouts
  Blackouts --> Witness
  Witness --> CLI
  Witness --> Viewer
~~~
The [component manifest](NOVELTY.md) links immutable releases. src/impact.js extracts the contact inversion. src/thermal.js retains the two-mass kernel, lag update and admissible-order traversal. src/solver.js is the pinned truss solver. src/heat.js adds equivalent thermal loads, response superposition, the outage optimizer and witness reconstruction. The CLI and standalone browser share study(settings). Invalid CLI input gives structured stderr and a nonzero exit.

Input units and bounds — eight speeds 0.1–5 m/s, width 1–12 integer slots, load 0–50,000 N downward, height 0.5–2 m and leg A area ratio 0.5–2. Output indices start at zero. Peak time starts with the first impact. Slot times start at shutdown. Stress signs are positive for tension. A blind result has null error. The plot joins discrete proxy stresses. With total loss its markers only indicate time. No user data leaves the page.

The modal branch reads the same reduced stiffness as the static analysis and returns sorted frequencies and unit apex axes. No modal quantity enters the blackout loss.
