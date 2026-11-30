// R04-C laboratory. Synthetic only. Node >=18. No PM4Py. Run from this directory.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
function experiment(){
 const S=["received","complete","doc_verified","dd_verified","credit_approved","offer_issued","offer_accepted","assignment_verified","funds_checked","funding_authorized","funding_confirmed","reconciliation_completed"];
 const times=[0,10,20,25,55,65,85,100,110,120,125,140];
 const rev=[...S];[rev[2],rev[3]]=[rev[3],rev[2]];
 const rw=[S[0],"incomplete","correction_received",...S.slice(1)];
 const reject=[...S.slice(0,4),"credit_rejected"],expired=[...S.slice(0,6),"offer_expired"];
 const missing=S.filter(s=>s!=="funding_authorized"),wrong=[...S];[wrong[9],wrong[10]]=[wrong[10],wrong[9]];
 const defs=[["V01",40,S,times,"funded"],["V02",20,rev,times,"funded"],["V03",15,rw,[0,10,130,140,150,155,185,195,215,230,240,250,255,270],"funded"],["V04",10,reject,[0,10,20,25,55],"rejected"],["V05",5,expired,[0,10,20,25,55,65,2945],"expired"],["V06",5,missing,times.filter((_,i)=>i!==9),"funded"],["V07",5,wrong,times,"funded"]];
 const clean=[];let idx=0;
 for(const [variant,n,trace,mins,outcome] of defs){for(let i=0;i<n;i++){const c="SYN-"+String(++idx).padStart(3,"0");const t0=Date.UTC(2026,0,5,8)+idx*60000;trace.forEach((activity,j)=>clean.push({event_id:c+"-"+String(j+1).padStart(2,"0"),case_id:c,activity,timestamp:new Date(t0+mins[j]*60000).toISOString(),seq:j+1,outcome,variant,evidence:"D6"}));}}
 const raw=[...clean,...clean.slice(0,3).map(x=>({...x})),{...clean[0],event_id:"BAD-001",timestamp:""},{...clean[1],event_id:"BAD-002",case_id:""}];
 const seen=new Map(),quarantine=[],good=[];let duplicates=0;
 for(const e of raw){if(!e.case_id||!e.activity||!e.event_id||!e.timestamp||!Number.isFinite(Date.parse(e.timestamp))){quarantine.push(e);continue;}if(seen.has(e.event_id)){if(JSON.stringify(seen.get(e.event_id))!==JSON.stringify(e))throw Error("conflicting duplicate");duplicates++;continue;}seen.set(e.event_id,e);good.push(e)}
 const by={};for(const e of good)(by[e.case_id]??=[]).push(e);const cases=Object.values(by).map(x=>x.sort((a,b)=>Date.parse(a.timestamp)-Date.parse(b.timestamp)||a.seq-b.seq));
 const allowed=[S,rev,rw,reject,expired];
 function distance(a,b){let prev=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const row=[i];for(let j=1;j<=b.length;j++)row.push(Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:2)));prev=row;}return prev.at(-1)}
 const dfg={},starts={},ends={},variants={};const results=[];
 for(const ev of cases){const a=ev.map(e=>e.activity),v=ev[0].variant;starts[a[0]]=(starts[a[0]]||0)+1;ends[a.at(-1)]=(ends[a.at(-1)]||0)+1;
 for(let j=1;j<a.length;j++){const key=a[j-1]+" -> "+a[j];const z=dfg[key]??={count:0,minutes:0};z.count++;z.minutes+=(Date.parse(ev[j].timestamp)-Date.parse(ev[j-1].timestamp))/60000;}
 const auth=a.indexOf("funding_authorized"),paid=a.indexOf("funding_confirmed"),failure=paid>=0&&(auth<0||auth>paid),minMoves=Math.min(...allowed.map(b=>distance(a,b)));const duration=(Date.parse(ev.at(-1).timestamp)-Date.parse(ev[0].timestamp))/60000;
 (variants[v]??={cases:0,trace:a,duration,outcome:ev[0].outcome,minMoves,critical:failure}).cases++;
 results.push({case_id:ev[0].case_id,variant:v,duration,outcome:ev[0].outcome,minMoves,critical:failure});}
 const funded=results.filter(r=>r.outcome==="funded"),dur=funded.map(r=>r.duration).sort((a,b)=>a-b),percentile=p=>{const pos=(dur.length-1)*p,i=Math.floor(pos);return dur[i]+(dur[Math.min(i+1,dur.length-1)]-dur[i])*(pos-i)};
 const N=results.length,fit=results.filter(r=>r.minMoves===0).length,critical=results.filter(r=>r.critical).length,rework=variants.V03.cases;
 const metrics={raw:raw.length,clean:good.length,duplicates,quarantine:quarantine.length,cases:N,activities:new Set(good.map(e=>e.activity)).size,variants:Object.keys(variants).length,dfgEdges:Object.keys(dfg).length,transitions:Object.values(dfg).reduce((z,x)=>z+x.count,0),fitting:fit,exactFit:fit/N,critical,criticalFunded:critical/funded.length,totalMoves:results.reduce((z,x)=>z+x.minMoves,0),funded:funded.length,approved:results.filter(r=>r.outcome!=="rejected").length,rejected:variants.V04.cases,expired:variants.V05.cases,rework,avgFunded:dur.reduce((a,b)=>a+b,0)/dur.length,p50:percentile(.5),p90:percentile(.9),slaFunded:funded.filter(r=>r.duration<=180).length/funded.length,reworkElapsed:rework*120,capacityMin:rework*6,capacityValue:rework*6*200,nominalFlagged:critical*10000000,disbursementFlagged:critical*9800000,mc1Illustrative:funded.length*69600};
 if(metrics.cases!==100||metrics.clean!==metrics.transitions+100||metrics.fitting!==90||metrics.critical!==10||metrics.funded!==85||metrics.totalMoves!==15||metrics.duplicates!==3||metrics.quarantine!==2)throw Error(JSON.stringify(metrics));
 return {metrics,variants,dfg,starts,ends,results,raw,good,quarantine};
}
function enumerate(xml){
 const nodes=[...xml.matchAll(/<bpmn:(startEvent|endEvent|userTask|serviceTask|exclusiveGateway|parallelGateway|eventBasedGateway|intermediateCatchEvent) id="Node_([^"]+)"/g)].map(m=>({type:m[1],id:m[2],in:[],out:[]}));
 const lookup=Object.fromEntries(nodes.map(n=>[n.id,n]));const edges=[...xml.matchAll(/<bpmn:sequenceFlow id="([^"]+)" sourceRef="Node_([^"]+)" targetRef="Node_([^"]+)"/g)].map(m=>({id:m[1],s:m[2],t:m[3]}));
 for(const e of edges){if(!lookup[e.s]||!lookup[e.t])throw Error("edge endpoint");lookup[e.s].out.push(e.id);lookup[e.t].in.push(e.id)}
 const start=nodes.find(n=>n.type==="startEvent");start.in.push("INIT");
 const paths=new Set(),stack=[{tokens:["INIT"],trace:[]}];let visits=0;
 while(stack.length){const {tokens,trace}=stack.pop();if(++visits>20000)throw Error("bound");if(!tokens.length){paths.add(trace.join(" "));continue;}
 for(const n of nodes){const input=n.type==="parallelGateway"?[n.in]:n.in.map(x=>[x]);for(const consume of input){if(!consume.length||!consume.every(x=>tokens.includes(x)))continue;const outputs=n.type==="parallelGateway"?[n.out]:n.out.length?n.out.map(x=>[x]):[[]];for(const produce of outputs){const remain=[...tokens];for(const x of consume)remain.splice(remain.indexOf(x),1);stack.push({tokens:[...remain,...produce],trace:n.type.endsWith("Gateway")?trace:[...trace,n.id]});}}}}
 return {paths:[...paths].sort(),nodes:nodes.length,edges:edges.length,visits};
}
const names=["FOI-BPMN-001-Factoring-ASIS-REF.bpmn","FOI-BPMN-002-Factoring-TOBE-REF.bpmn","FOI-BPMN-003-Confirming-REF.bpmn","FOI-BPMN-004-Cartera-Cobranza-REF.bpmn"];
const expected=[{"model":"FOI-BPMN-001-Factoring-ASIS-REF.bpmn","path":"s a b c d r o w f t v p cl ef","expected":true,"label":"ASIS funded"},{"model":"FOI-BPMN-001-Factoring-ASIS-REF.bpmn","path":"s a b c d r o w f t p cl ef","expected":false,"label":"ASIS without checker"},{"model":"FOI-BPMN-002-Factoring-TOBE-REF.bpmn","path":"s a b doc kyb r o msg f t v p cl ef","expected":true,"label":"TOBE doc before KYB"},{"model":"FOI-BPMN-002-Factoring-TOBE-REF.bpmn","path":"s a b kyb doc r o msg f t v p cl ef","expected":true,"label":"TOBE KYB before doc"},{"model":"FOI-BPMN-002-Factoring-TOBE-REF.bpmn","path":"s a b doc r o msg f t v p cl ef","expected":false,"label":"TOBE missing KYB"},{"model":"FOI-BPMN-002-Factoring-TOBE-REF.bpmn","path":"s a b doc kyb r o timer eo","expected":true,"label":"TOBE expiration"},{"model":"FOI-BPMN-002-Factoring-TOBE-REF.bpmn","path":"s a b ret ep","expected":true,"label":"TOBE suspend"},{"model":"FOI-BPMN-002-Factoring-TOBE-REF.bpmn","path":"s a b doc kyb r o msg f t p v cl ef","expected":false,"label":"TOBE payment before checker"},{"model":"FOI-BPMN-003-Confirming-REF.bpmn","path":"s a k r b c d o w f t v p c2 end","expected":true,"label":"Confirming advance"},{"model":"FOI-BPMN-003-Confirming-REF.bpmn","path":"s a k r b c d o w e3","expected":true,"label":"Confirming declined"},{"model":"FOI-BPMN-003-Confirming-REF.bpmn","path":"s a k r b c d o w f t p c2 end","expected":false,"label":"Confirming without checker"},{"model":"FOI-BPMN-004-Cartera-Cobranza-REF.bpmn","path":"s a b m f z end","expected":true,"label":"Collection closed"},{"model":"FOI-BPMN-004-Cartera-Cobranza-REF.bpmn","path":"s a b m p e3","expected":true,"label":"Collection partial"},{"model":"FOI-BPMN-004-Cartera-Cobranza-REF.bpmn","path":"s a b c e1","expected":true,"label":"Unidentified payment"},{"model":"FOI-BPMN-004-Cartera-Cobranza-REF.bpmn","path":"s a b m z end","expected":false,"label":"Collection without reconciliation"}];
const graphs=Object.fromEntries(names.map(n=>[n,enumerate(fs.readFileSync(path.join(here,'../bpmn',n),'utf8'))]));
const checks=expected.map(t=>({...t,actual:graphs[t.model].paths.includes(t.path)}));
if(checks.some(t=>t.expected!==t.actual)) throw Error('BPMN structural check mismatch');
const x=experiment();
console.log(JSON.stringify({metrics:x.metrics,variants:x.variants,checks},null,2));
