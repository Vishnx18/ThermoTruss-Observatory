# Search · 31 December 2026
- structural health monitoring robust optimal sensor placement burst packet loss truss thermal stress time sampling schedule research
- site:github.com truss thermal expansion FEM temperature loads structural monitoring
- thermal stress truss temperature load product structural FEM software skyciv
- sensor scheduling burst packet dropout robust peak detection transient thermocouple blackout monitoring

[SkyCiv](https://skyciv.com/structural-software/truss-and-frame/) and [fieldcraft](https://github.com/tangency-labs/fieldcraft/blob/develop/docs/manual/structural/elements.md) cover structural models. [Bridge monitoring](https://www.sciencedirect.com/science/article/pii/S2352012426006697) addresses sensor placement. [Packet-drop scheduling](https://mural.maynoothuniversity.ie/id/eprint/11464/1/SD-Sensor-2017.pdf) considers estimation under lost packets. The descriptions reviewed did not show this combination of impact-driven truss eigenstrain, delayed probe response and exact minimax time selection against an arbitrary contiguous outage with a stress witness. Limited search cannot establish global uniqueness.

## Pinned portfolio inputs
- [Structural-FEM-Engine](https://github.com/Vishnx18/Structural-FEM-Engine/tree/b90af941f7131ae52eda7d6f9477c6eab530d14d) — Day 001 stiffness and sparse solve
- [Impact-Heat-Envelope](https://github.com/Vishnx18/Impact-Heat-Envelope/tree/0f19a1639895676be2d4ba44e346f801dcdd7e59) — Day 008 restitution inversion
- [Thermal-Core-Rebound](https://github.com/Vishnx18/Thermal-Core-Rebound/tree/3ea5a89de61333c8ea626ec648d5103cf0125d1f) — Day 009 two-temperature kernel via Day 010
- [Thermal-Logger-Planner](https://github.com/Vishnx18/Thermal-Logger-Planner/tree/ca7f3998afd21c0e9e7abef459489205f97e98b9) — Day 010 lag propagation, order enumeration, fixture and build scaffolding

Days 002–007 cover cargo, strain gauges, load design and vibration. Day 010 allows one missing sample. Here all scheduled readings in a blackout disappear together. Compare its four-slot plan and uniform timing under identical outages. The new superset transform supports disconnected time sets.
