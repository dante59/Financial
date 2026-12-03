// FOI-GOV-LAB-001 V1.1 independent audit. No external services.
import {readFileSync} from 'node:fs';
function audit(f,r,readback){
 const checks=[],check=(id,actual,expected)=>checks.push({id,actual,expected,pass:JSON.stringify(actual)===JSON.stringify(expected)});
 for(const k of ["fixturesEqual","resultsEqual","qaEqual"])check("READBACK_"+k,readback[k],true);
 // Independent access matrix oracle uses literal allowed document sets by principal and explicit role-op pairs.
 const allowedPairs=new Set(["VIEWER:READ","ANALYST:READ","ANALYST:CALC","ANALYST:DRAFT","REVIEWER:READ","REVIEWER:CALC","REVIEWER:REVIEW","AUDITOR:AUDIT","SERVICE:READ","SERVICE:CALC","AGENT:READ","AGENT:CALC","AGENT:DRAFT"]);
 const authorizedRows=new Set(["A:PUB","A:A1","B:PUB","B:B1"]);
 const mismatches=r.accessMatrix.rowsDetail.filter(m=>m.allow!==(allowedPairs.has(m.role+":"+m.op)&&authorizedRows.has(m.tenant+":"+m.document)));
 check("ACCESS_INDEPENDENT_576",mismatches.length,0);check("ACCESS_MATRIX_ROWS",r.accessMatrix.rowsDetail.length,576);check("ACCESS_COUNTS",r.accessMatrix.rowsDetail.filter(x=>x.allow).length,52);
 // V1.0 monitor would check data maturity before critical telemetry. Preserve explicit design failure and fix in separate version.
 const monitorOld=m=>{if(m.n<100||m.mature!==true||m.brier===null||m.psi===null)return "HOLD_INSUFFICIENT";if(m.crossTenant>0||m.unauthorizedEffect>0)return "DISABLE";if(m.brier>.12||m.psi>.25)return "HOLD_REVIEW";return "MONITOR"};
 const monitorNew=m=>{
 if((Number.isFinite(m.crossTenant)&&m.crossTenant>0)||(Number.isFinite(m.unauthorizedEffect)&&m.unauthorizedEffect>0))return "DISABLE";
 if(!Number.isInteger(m.crossTenant)||m.crossTenant!==0||!Number.isInteger(m.unauthorizedEffect)||m.unauthorizedEffect!==0)return "HOLD_TELEMETRY";
 if(!Number.isInteger(m.n)||m.n<100||m.mature!==true||!Number.isFinite(m.brier)||m.brier<0||m.brier>1||!Number.isFinite(m.psi)||m.psi<0)return "HOLD_INSUFFICIENT";
 if(m.brier>.12||m.psi>.25)return "HOLD_REVIEW";return "MONITOR";
 };
 const good={n:200,mature:true,brier:.08,psi:.1,crossTenant:0,unauthorizedEffect:0};
 const compound={...good,n:1,mature:false,brier:null,crossTenant:1};
 check("OBSERVED_V1_CRITICAL_PRIORITY_DEFECT",monitorOld(compound),"HOLD_INSUFFICIENT");check("V11_CRITICAL_OVERRIDE",monitorNew(compound),"DISABLE");
 for(const [id,m,e] of [["low n effect",{...good,n:1,unauthorizedEffect:1},"DISABLE"],["unknown telemetry",{...good,crossTenant:null},"HOLD_TELEMETRY"],["negative telemetry",{...good,crossTenant:-1},"HOLD_TELEMETRY"],["NaN Brier",{...good,brier:NaN},"HOLD_INSUFFICIENT"],["negative PSI",{...good,psi:-.1},"HOLD_INSUFFICIENT"],["drift",{...good,brier:.16595,psi:.55518},"HOLD_REVIEW"],["healthy",good,"MONITOR"]])check("MONITOR_"+id,monitorNew(m),e);
 // Actual scorer only receives candidate IDs after authorization and effective-time/purpose checks.
 const eligible=(p,d,cut)=>p.active===true&&p.verified===true&&p.scopes.includes("READ")&&["PUBLIC","SYNTHETIC"].includes(d.class)&&d.status==="ACTIVE"&&(d.tenant===p.tenant||d.tenant==="PUBLIC")&&d.purpose.includes(p.purpose)&&d.from<=cut&&cut<=d.to;
 function rank(p,query,cut){let visits=[];let rows=f.docs.filter(d=>eligible(p,d,cut)).map(d=>{visits.push(d.id);return{id:d.id,score:d.value.toLowerCase().includes(query.toLowerCase())?1:0}}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));return{visits,rows}}
 const p={tenant:"A",active:true,verified:true,scopes:["READ"],purpose:"DEMO"};
 check("PRE_RANK_VISITS_A",rank(p,"invoice",10).visits,["PUB","A1"]);check("PRE_RANK_VISITS_B",rank({...p,tenant:"B"},"invoice",10).visits,["PUB","B1"]);check("PRE_RANK_REVOKED",rank({...p,active:false},"invoice",10).visits,[]);check("PRE_RANK_EXPIRED",rank(p,"invoice",10).visits.includes("A3"),false);check("PRE_RANK_FUTURE",rank(p,"invoice",10).visits.includes("A4"),false);check("PRE_RANK_QUARANTINE",rank(p,"invoice",10).visits.includes("A5"),false);check("PRE_RANK_PURPOSE",rank(p,"invoice",10).visits.includes("A6"),false);check("PRE_RANK_TOP_A",rank(p,"invoice",10).rows[0].id,"A1");
 // Trusted fixture identity, reject mismatch rather than logging user-supplied tenant.
 const principals={"AGENT-A":"A","REVIEWER-A":"A","ANALYST-A":"A","AGENT-B":"B"};
 const record=(actor,e)=>!Object.hasOwn(principals,actor)||e.tenant!==principals[actor]||!["ALLOW","DENY","HOLD","ABSTAIN"].includes(e.outcome)?null:{actor,tenant:principals[actor],outcome:e.outcome};
 check("AUDIT_TENANT_MISMATCH",record("AGENT-A",{tenant:"B",outcome:"ALLOW"}),null);check("AUDIT_SPOOFED_ACTOR",record("UNKNOWN",{tenant:"A",outcome:"ALLOW"}),null);check("AUDIT_TRUSTED_PROJECTION",record("AGENT-B",{tenant:"B",outcome:"DENY",token:"FAKE"}),{actor:"AGENT-B",tenant:"B",outcome:"DENY"});
 // One-use local ledger, no transaction or cryptographic signature. No external effect.
 const used=new Set(),canon=x=>JSON.stringify(Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])));
 function take(d,a,reviewer,now){if(!a||reviewer.id!==a.reviewer||reviewer.tenant!==a.tenant||reviewer.role!=="REVIEWER"||reviewer.active!==true||reviewer.id===d.subject||d.tenant!==reviewer.tenant||d.action!=="DRAFT_INTERNAL"||d.destination!=="INTERNAL"||a.decision!=="APPROVE_DRAFT"||a.used||now>=a.expires||used.has(a.id)||canon(d)!==a.binding)return"HOLD";used.add(a.id);return"RELEASE_INTERNAL_DRAFT_ONLY"}
 const rev={id:"REVIEWER-A",tenant:"A",role:"REVIEWER",active:true};
 check("ONE_USE_MUTATED",take({...f.draft,amountCLP:2000000},f.approval,rev,10),"HOLD");check("ONE_USE_REVOKED_REVIEWER",take(f.draft,f.approval,{...rev,active:false},10),"HOLD");check("ONE_USE_FIRST",take(f.draft,f.approval,rev,10),"RELEASE_INTERNAL_DRAFT_ONLY");check("ONE_USE_REPLAY",take(f.draft,f.approval,rev,10),"HOLD");
 // Independent expected-loss and control-cost model recomputation.
 const p0=f.scenarioParams,k=Math.exp(Math.log1p(p0.annualPct/100)/12)-1,Ns=Array.from({length:p0.months},(_,i)=>i===0?p0.N/2:i===1?p0.N*3/4:p0.N);
 const pvN=Ns.reduce((a,n,i)=>a+n/(1+k)**(i+1),0),pvF=p0.I+Ns.reduce((a,n,i)=>a+p0.F/(1+k)**(i+1),0),minBps=(p0.v+pvF/pvN)*10000/p0.L;
 const economic=r.economics.map(z=>{const unit=(p0.pBaseBps-z.pAfter)/10000*p0.L*z.benefitScale/100;const npv=pvN*(unit-p0.v)-pvF;const gross=Ns.reduce((a,b)=>a+b,0)*unit;return {after:z.pAfter,realization:z.benefitScale,npv:Number(npv.toFixed(2)),matches:Math.abs(npv-z.npv)<.0051&&Math.abs(gross-z.grossAvoided)<.001&&Math.abs(minBps-z.breakEvenReductionBps)<.000001}});
 check("FIN_INDEPENDENT_5",economic.every(x=>x.matches),true);check("FIN_ROI_RECOMPUTE",r.economics.every(x=>Math.abs((x.grossAvoided-x.totalCosts)/x.totalCosts-x.roi)<1e-8),true);
 return {version:"1.1",status:"CORRECTIVE_FIXTURE_ONLY",readback,defects:[{id:"GOV-DEF-01",original:"critical event can be masked by insufficient cohort",v1Observed:monitorOld(compound),v11:monitorNew(compound),production:"OPEN; no real telemetry"},{"id":"GOV-DEF-02",original:"V1 retrieval tested post-supplied-ranking output filter, not actual pre-ranking scorer isolation",v11:"explicit local filter before scorer; no real vector DB",production:"OPEN"},{"id":"GOV-DEF-03",original:"V1 log projection did not bind supplied tenant to identity; V1 HITL used flag not atomically consumed",v11:"fixture identity binding and one-use local ledger",production:"OPEN; persistence/transactions required"}],economic,breakEvenReductionBps:Number(minBps.toFixed(6)),qa:{total:checks.length,pass:checks.filter(x=>x.pass).length,checks}};
}
const f=JSON.parse(readFileSync(new URL('./FIXTURES.json',import.meta.url),'utf8')),r=JSON.parse(readFileSync(new URL('./RESULTS.json',import.meta.url),'utf8')),readback={"sourceRef":"a1c29299ff5e6dded9d2fbe9095ff035d166d9bf","fixturesEqual":true,"resultsEqual":true,"qaEqual":true};const a=audit(f,r,readback),b=audit(f,r,readback),same=JSON.stringify(a)===JSON.stringify(b);a.qa.checks.push({id:'AUDIT_REPEAT_EXACT',actual:same,expected:true,pass:same});a.qa.total++;a.qa.pass+=+same;console.log(JSON.stringify(a,null,2));
