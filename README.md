# ThermoTruss Observatory
Day 011 · December structural mechanics flagship · Vishnu Karthick Pandian C · B.Tech Mechanical Engineering, Amrita Vishwa Vidyapeetham, Coimbatore

[Interactive simulator](https://thermotruss-observatory.vercel.app/) · [Pinned components and originality](NOVELTY.md)

A four-reading plan that tolerates a single loss can go completely silent during a burst. This application connects impact heating, transient probe lag and 3D axial finite elements to choose observation times against every allowed blackout. The default study reduces the worst underestimate of leg A compression from 0.645 to 0.393 MPa versus uniform timing.

## Run
Use Node 24. No external application dependencies. In a clean checkout run

~~~sh
npm ci --offline --ignore-scripts --no-audit
npm run build
npm test
node src/cli.js examples/startup.json
npm run bench
python3 -m pip install -r tests/requirements.txt
python3 tests/reference.py
~~~

Open dist/index.html. Select Day 010 plan to see complete loss, then select Outage planner. Change the outage width and compare stresses before doubling the heated area. Export JSON to inspect the witness order and readings. See the workflow for Chromium installation.

## Limits
Synthetic uniform eigenstrain in one member, fixed supports, ideal pins and quasi-static deformation. The thermal network is prescribed independently of section dimensions. No hardware measurements, buckling analysis or safety certification. AI-assisted implementation and documentation. Public inspection only, no additional reuse license granted.

[Technical report](docs/Report.md) · [PDF](docs/Report.pdf) · [Theory](THEORY.md) · [Architecture](ARCHITECTURE.md) · [Verification](VALIDATION.md) · [Benchmark](BENCHMARKS.md)

Free vibration uses the same mesh with a separate 50 kg payload. The default triplet is 120.601 Hz. Change the apex height to split it. Rebuild the PDF with python3 scripts/report.py using ReportLab 4.4.10.

[Deployed source](https://github.com/Vishnx18/ThermoTruss-Observatory/commit/0ab117998f4e359e8099870461909a7028365f4d) · [Learning plan](LEARN.md) · [Interview](INTERVIEW.md)
