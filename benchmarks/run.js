import {study} from '../src/heat.js';
import {readFileSync} from 'node:fs';
import {cpus} from 'node:os';
const cfg=JSON.parse(readFileSync('examples/startup.json'));
for(let i=0;i<3;i++)study(cfg);
const times=Array.from({length:21},()=>{
 const start=performance.now();study(cfg);return performance.now()-start;
}).sort((a,b)=>a-b);
console.log(JSON.stringify({node:process.version,cpu:cpus()[0].model,os:process.platform,
 samples:times.length,median_ms:times[10],p95_ms:times[19],
 maxRSS_KiB:process.resourceUsage().maxRSS,...study(cfg)},null,2));
