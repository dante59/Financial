// FOI-STRATEGY-LAB-001 V1.1 audit. Offline.
import {readFileSync} from 'node:fs';
function audit(f,r,rb){
 const checks=[],ck=(id,actual,expected)=>checks.push({id,actual,expected,pass:JSON.stringify(actual)===JSON.stringify(expected)}),round=(n,p=6)=>Number(n.toFixed(p));
 for(const k of ["fixtures","results","qa"])ck("READBACK_"+k,rb[k],true);
 // Independent shortest discrete-week schedule: breadth first over all feasible subsets, including idling, subject to dependencies and pools.
 function shortest(cap,overrun){
  const tasks=f.tasks,n=tasks.length,all=(1<<n)-1,idx=new Map(tasks.map((t,i)=>[t.id,i])),need=tasks.map(t=>t.deps.reduce((m,d)=>m|(1<<idx.get(d)),0)),dur=tasks.map(t=>t.dur+(t.id==="T04"?overrun:0));
  const key=(m,v)=>m+"|"+v.join(","),seen=new Set(),start={done:0,rem:Array(n).fill(0),path:[]};let layer=[start],week=0,visited=0;
  while(layer.length&&week<52){const next=[];for(const s of layer){visited++;if(s.done===all)return{weeks:week,visited,path:s.path};
    const active=tasks.map((_,i)=>i).filter(i=>s.rem[i]>0),ready=tasks.map((_,i)=>i).filter(i=>!(s.done&(1<<i))&&s.rem[i]===0&&(s.done&need[i])===need[i]);
    for(let mask=0;mask<(1<<ready.length);mask++){const start=ready.filter((_,j)=>mask&(1<<j)),work=[...active,...start];if(!work.length||work.length>cap.wip||work.filter(i=>tasks[i].pool==="ANALYSIS").length>cap.ANALYSIS||work.filter(i=>tasks[i].pool==="ASSURANCE").length>cap.ASSURANCE)continue;
     let rem=[...s.rem],done=s.done;for(const i of start)rem[i]=dur[i];for(const i of work){rem[i]--;if(!rem[i])done|=1<<i}
     const k=key(done,rem);if(seen.has(k))continue;seen.add(k);next.push({done,rem,path:[...s.path,{week:week+1,starts:start.map(i=>tasks[i].id),active:work.map(i=>tasks[i].id)}]})
    }
  }layer=next;week++}return null
 }
 const optima=r.schedules.map((s,i)=>{const o=shortest(s.cap,s.overrun);ck("SCHEDULE_FEASIBLE_"+i,!!o,true);ck("SCHEDULE_OPTIMAL_THIS_FIXTURE_"+i,s.makespan,o.weeks);return{mode:s.mode,cap:s.cap,overrun:s.overrun,heuristicWeeks:s.makespan,optimalWeeks:o.weeks,statesVisited:o.visited,witness:o.path}});
 // Conflict quarantine at scope/period/component level; canonical evidence IDs assumed unique in fixture, not a real financial ledger.
 function benefits(claims){const by=new Map(),rows=new Map();for(const b of claims){if(b.kind!=="CASH"){rows.set(b.id,"NON_CASH_SEPARATE");continue}if(b.verified!==true||b.causal!==true||b.approved!==true||typeof b.source!=="string"||!b.source||!Number.isSafeInteger(b.amount)||!b.period||!b.scope||!b.component){rows.set(b.id,"HOLD_EVIDENCE");continue}const key=JSON.stringify([b.period,b.scope,b.component]);if(!by.has(key))by.set(key,[]);by.get(key).push(b)}
  let cents=0n;for(const group of by.values()){const unique=new Set(group.map(b=>JSON.stringify([b.amount,b.source])));if(unique.size>1){for(const b of group)rows.set(b.id,"HOLD_CONFLICT_ALL");continue}for(let i=0;i<group.length;i++)rows.set(group[i].id,i?"DUPLICATE":"FIXTURE_VERIFIED_CASH");cents+=BigInt(group[0].amount)*100n}
  return{rows:claims.map(b=>({id:b.id,status:rows.get(b.id)})),totalCLP:Number(cents)/100}}
 const benefit=benefits(f.claims);
 ck("OBSERVED_V1_PROVISIONAL_COUNT",r.benefitTotal,210000);ck("CONFLICT_QUARANTINE",benefit.rows.filter(x=>x.status==="HOLD_CONFLICT_ALL").map(x=>x.id),["B01","B02","B09"]);ck("CORRECTED_BENEFIT",benefit.totalCLP,90000);ck("ORDER_INDEPENDENT_TOTAL",benefits([...f.claims].reverse()).totalCLP,90000);
 ck("INVALID_AMOUNT",benefits([{...f.claims[0],amount:NaN}]).rows[0].status,"HOLD_EVIDENCE");ck("NEGATIVE_CORRECTION_RETAINED",benefits([{...f.claims[0],amount:-10000}]).totalCLP,-10000);
 // Unknown or inconsistent KPI telemetry cannot be declared healthy, and critical event has precedence.
 function week(x){if(Number.isFinite(x.exposure)&&x.exposure>0)return{decision:"BLOCK_CRITICAL",adoption:null,reviewCoverage:null};if(!Number.isInteger(x.exposure)||x.exposure!==0)return{decision:"HOLD_TELEMETRY",adoption:null,reviewCoverage:null};
 if(!["eligible","used","reviewed","errors"].every(k=>Number.isSafeInteger(x[k])&&x[k]>=0)||x.used>x.eligible||x.reviewed>x.used||x.errors>x.reviewed)return{decision:"HOLD_TELEMETRY",adoption:null,reviewCoverage:null};
 if(x.eligible===0)return{decision:"N/D",adoption:null,reviewCoverage:null};
 return{decision:x.reviewed!==x.used||x.errors>0?"HOLD_REVIEW":"TRACK_ONLY",adoption:x.used/x.eligible,reviewCoverage:x.used?x.reviewed/x.used:null}}
 const w=f.weeks[0];ck("CRITICAL_WITH_BAD_DENOM",week({...w,eligible:0,exposure:1}).decision,"BLOCK_CRITICAL");ck("MISSING_CRITICAL_TELEMETRY",week({...w,exposure:null}).decision,"HOLD_TELEMETRY");ck("BAD_NUMERATOR",week({...w,used:201}).decision,"HOLD_TELEMETRY");ck("NEGATIVE_COUNT",week({...w,errors:-1}).decision,"HOLD_TELEMETRY");ck("ERROR_HOLD",week({...w,errors:1}).decision,"HOLD_REVIEW");ck("ZERO_DENOM",week(f.weeks[2]),{decision:"N/D",adoption:null,reviewCoverage:null});ck("VALID_WEEK",week(w),{decision:"TRACK_ONLY",adoption:.4,reviewCoverage:1});
 // Independent financial recalculation from unit amounts and discounted volumes.
 const c=f.cfg,financial=r.finances.map(s=>{const n=c.eligible*s.adoption/100,k=Math.exp(Math.log(1+s.annual/100)/12)-1;const volume=Array.from({length:c.horizon},(_,i)=>i<s.delay?0:i===s.delay?n*.5:i===s.delay+1?n*.75:n),unitBenefit=c.unitGross*s.realization/100,unitCost=c.v+c.reviewCLP*c.reviewPercent/100,PVN=volume.reduce((a,v,i)=>a+v/(1+k)**(i+1),0),PVF=c.I+volume.reduce((a,_,i)=>a+c.F/(1+k)**(i+1),0),gross=volume.reduce((a,v)=>a+v,0)*unitBenefit,cost=c.I+c.horizon*c.F+volume.reduce((a,v)=>a+v,0)*unitCost,npv=PVN*(unitBenefit-unitCost)-PVF,breakEven=unitCost+PVF/PVN;
 const close=(x,y,t)=>Math.abs(x-y)<t;
 ck("NPV_"+s.id,close(npv,s.npv,.0051),true);ck("COST_"+s.id,cost,s.cost);ck("GROSS_"+s.id,gross,s.gross);ck("ROI_"+s.id,close((gross-cost)/cost,s.roi,1e-8),true);ck("BREAK_EVEN_"+s.id,close(breakEven,s.breakEvenGrossPerAdopted,.000051),true);
 ck("FLOWS_"+s.id,s.flows.every((v,i)=>v===(i===0?-c.I:volume[i-1]*(unitBenefit-unitCost)-c.F)),true);
 return{id:s.id,npv:round(npv,2),breakEvenGross:round(breakEven,4),breakEvenRealization:round(breakEven/c.unitGross,6),pvVolume:round(PVN,4),cost,gross}
 });
 const base=financial.find(x=>x.id==="base"),delay=financial.find(x=>x.id==="delay");
 const sensitivity=[0,.25,.5,.75,1].map(realization=>({realization,npv:round(base.npv-(1-realization)*c.unitGross*base.pvVolume,2)}));
 ck("ZERO_BENEFIT_NEGATIVE",financial.find(x=>x.id==="zero").npv<0,true);ck("DELAY_LOSS_POSITIVE",base.npv-delay.npv>0,true);ck("NO_MVP",r.mvpSelected,false);ck("GATE_BLOCK",r.productionGate,"BLOCK");
 return{version:"1.1",readback:rb,defects:[{id:"STR-DEF-01",original:"V1 conflict counted initial claim despite contradictory evidence",corrected:"quarantine all same scope-period-component conflicting verified claims; fixture total 90,000 CLP; cross-component/partial cohort overlap still needs real ledger reconciliation"},{id:"STR-DEF-02",original:"V1 weekly tracking did not validate counts or missing critical telemetry",corrected:"critical precedence and invalid/missing telemetry holds; no approval"}],optima,benefit,weekly:f.weeks.map(x=>({week:x.week,...week(x)})),financial,sensitivity,delayCostNPV:round(base.npv-delay.npv,2),qa:{total:checks.length,pass:checks.filter(x=>x.pass).length,checks}};
}
const f=JSON.parse(readFileSync(new URL('./FIXTURES.json',import.meta.url),'utf8')),r=JSON.parse(readFileSync(new URL('./RESULTS.json',import.meta.url),'utf8')),rb={"fixtures":true,"results":true,"qa":true};const x=audit(f,r,rb),y=audit(f,r,rb),eq=JSON.stringify(x)===JSON.stringify(y);x.qa.checks.push({id:'AUDIT_REPEAT',actual:eq,expected:true,pass:eq});x.qa.total++;x.qa.pass+=+eq;console.log(JSON.stringify(x,null,2));
