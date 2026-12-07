import {performance} from 'node:perf_hooks';
import {simulate} from '../public/instructor/menu-engineering-dashboard/profit-core.mjs';
const analysis={contribution:500000,items:Array.from({length:500},(_,i)=>({id:String(i),net:13.33,cost:3.33,sold:100}))};
const scenario={net:14.5,cost:3.44,sold:90};
for(let i=0;i<1000;i++)simulate(analysis,'499',scenario);
const samples=[];for(let i=0;i<10000;i++){const start=performance.now();simulate(analysis,'499',scenario);samples.push(performance.now()-start)}samples.sort((a,b)=>a-b);
console.log(JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,items:500,samples:samples.length,medianMs:samples[4999],p95Ms:samples[9499],maxMs:samples.at(-1),scope:'core_only_not_DOM'},null,2));
