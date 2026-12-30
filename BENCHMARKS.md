# Benchmark
Run npm run bench for three warmups followed by 21 complete serial studies under Node 24.24.0. Linux AMD EPYC 9V74 recorded 56.443 ms median, 170.693 ms nearest-rank p95 and 257,204 KiB peak process RSS including runtime. No rendering or startup in timed calls. Host load and garbage collection affect timing.

Method | Slots | Worst compression underestimate
---|---|---
Day 010 | 6,7,8,9 | Total loss possible
Uniform | 0,5,10,15 | 0.644997 MPa
Outage planner | 5,7,9,11 | 0.393274 MPa

See benchmarks/results.json and benchmarks/reference.json. Each method uses four readings at 0.4 s grid spacing and the same 13 possible four-slot outages. The risk reduction is 39.0% relative to uniform.
