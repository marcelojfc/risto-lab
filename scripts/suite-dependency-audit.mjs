import {spawnSync} from 'node:child_process';
for(const [scope,args] of [['all',[]],['production',['--omit=dev']]]){
 const p=spawnSync('npm',['audit','--json',...args],{encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024});
 if(p.error)throw p.error;
 let report;try{report=JSON.parse(p.stdout)}catch{throw Error('npm audit returned no parseable report for '+scope)}
 if(report.error||!report.metadata?.vulnerabilities||!report.vulnerabilities)throw Error('npm audit unavailable for '+scope+': '+JSON.stringify(report.error??{}));
 console.log('SUITE_DEPENDENCY_AUDIT '+JSON.stringify({scope,counts:report.metadata.vulnerabilities,packages:Object.entries(report.vulnerabilities).map(([name,v])=>({name,severity:v.severity,isDirect:v.isDirect,range:v.range,nodes:v.nodes,via:v.via.map(a=>typeof a==='string'?a:{source:a.source,title:a.title,url:a.url,severity:a.severity,range:a.range}),fixAvailable:v.fixAvailable}))}));
 // Do not suppress audit service errors; advisory findings are triaged against production and build exposure before release.
 if(![0,1].includes(p.status))throw Error('Unexpected npm audit exit code '+p.status);
}
