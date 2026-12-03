// Independent supplemental audit, V1.1; run with Node >=18 beside FIXTURES and RESULTS.
import {readFileSync} from 'node:fs';
function audit(res,fix){
 const checks=[],check=(id,pass,detail="")=>checks.push({id,pass:!!pass,detail}),round=(x,n=6)=>Number(x.toFixed(n));
 // Independently recompute cash flows from source parameters (integer CLP cents).
 const npv=(flows,k)=>flows.map((f,i)=>f*Math.pow(1+k,-i)).reduce((a,b)=>a+b,0);
 const cases=res.finance.map(r=>{
 const p=fix.finance.params.find(p=>p[0]===r.tech),s=fix.finance.scenarios.find(s=>s[0]===r.scenario);
 const [tech,I,F,v,bp,review,minutes,reviewMinutes]=p,[sc,N,benefit,pm,annual]=s;
 const k=Math.exp(Math.log(1+annual/100)/12)-1;const Ns=Array.from({length:24},(_,i)=>i===0?N/2:i===1?N*3/4:N);
 // cost per operation in cents: error bp x L = bp*10 CLP; review% x 500 = review*5 CLP.
 const external=review*5,error=bp*pm*10,op=BigInt((v+external+error)*100);
 const flows=[-I,...Ns.map(n=>Number(BigInt(n)*BigInt(benefit*100)-BigInt(n)*op-BigInt(F*100))/100)];
 const cap=Ns.reduce((sum,n)=>sum+n,0),tco=I+24*F+cap*(v+external),riskCost=tco+cap*error,gross=cap*benefit;
 const pvN=Ns.reduce((sum,n,i)=>sum+n/(1+k)**(i+1),0),pvFixed=I+Array.from({length:24},(_,i)=>F/(1+k)**(i+1)).reduce((a,b)=>a+b,0);
 const be=(v+external+error)+pvFixed/pvN;
 const unitNet=benefit-v-external-error;
 const requiredN=unitNet>0?pvFixed/(unitNet*(pvN/N)):null;
 const fActual=r.flows;
 const match=flows.length===fActual.length&&flows.every((x,i)=>x===fActual[i])&&Math.abs(npv(flows,k)-r.npv)<.0051&&Math.abs(tco-r.tco)<.01&&Math.abs(riskCost-r.riskAdjustedCost)<.01&&Math.abs(gross-r.gross)<.01&&Math.abs(be-r.breakEvenBenefit)<.000051;
 check("FIN_"+tech+"_"+sc,match);
 return {tech,scenario:sc,recomputedNpv:round(npv(flows,k),2),requiredSteadyCases:requiredN===null?null:Math.ceil(requiredN),requiredAdoptionOf800:requiredN===null?null:round(requiredN/800),breakEvenBenefit:round(be,4),capacityMinutesSteady:round(N*(12-minutes-review/100*reviewMinutes)),unitExternalReview:external,unitExpectedError:error,unitNet,PVVolume:round(pvN),PVFixed:round(pvFixed,2)};
 });
 // Baseline reconciliation from canonical inputs, not a replacement.
 const k=1.15**(1/12)-1;
 const baseline=[["A1",480,1500000,200000,1500,100,100],["A2",640,3000000,350000,2000,200,500]].map(([id,N,I,F,s,v,e])=>({id,npv:round(npv([-I,...Array.from({length:24},(_,i)=>N*(i===0?.5:i===1?.75:1)*(s-v-e)-F)],k),2)}));
 check("CANONICAL_A1",Math.abs(baseline[0].npv-6865138.68)<.01);check("CANONICAL_A2",Math.abs(baseline[1].npv-6418861.37)<.01);
 // Compare extra gross benefit required to beat reference, using common PV volume.
 const baseRows=res.finance.filter(x=>x.scenario==="base"),rule=baseRows.find(x=>x.tech==="RULE_SQL"),pv=cases.find(x=>x.tech==="RULE_SQL"&&x.scenario==="base").PVVolume;
 const switches=baseRows.filter(x=>x.tech!==rule.tech).map(r=>({tech:r.tech,additionalBenefitPerAdoptedCaseToEqualRule:round((rule.npv-r.npv)/pv,2),comparisonConditionalOnEquivalentOutcomes:true}));
 // Benefit realization sensitivity (not additional causal evidence).
 const realized=baseRows.flatMap(r=>[0,.25,.5,.75,1].map(f=>({tech:r.tech,realizationFraction:f,npv:round(r.npv-(1-f)*r.benefit*pv,2)})));
 check("REALIZATION_ZERO_NEGATIVE",realized.filter(x=>x.realizationFraction===0).every(x=>x.npv<0));check("SWITCH_ALL_POSITIVE",switches.every(x=>x.additionalBenefitPerAdoptedCaseToEqualRule>0));
 // V1.1 supplemental interpretation: gate on coverage, do not adjust observed data.
 const casesMC=fix.mcda.usecases,profiles=fix.mcda.profiles,criteria=fix.mcda.criteria;
 const decisions=casesMC.map(u=>{
 const rows=res.mcda.matrix.filter(r=>r.case===u.id);
 const revised=rows.map(r=>{
 let status=r.status;
 if(status==="DESIGN_CANDIDATE_NO_PRODUCTION"&&r.ratings[0]<3)status="BASELINE_OR_PARTIAL_COVERAGE_ONLY";
 if(u.id==="C4"&&r.technology==="RULE_SQL"&&status==="DESIGN_CANDIDATE_NO_PRODUCTION")status="BOUNDED_STRUCTURED_LOOKUP_ONLY";
 if(u.id==="C6"&&r.technology==="MULTIAGENT"&&status==="DESIGN_CANDIDATE_NO_PRODUCTION")status="CONDITIONAL_INCREMENTAL_VALUE_NOT_ESTABLISHED";
 const scores=r.ratings?Object.fromEntries(Object.entries(profiles).map(([p,w])=>{let a=[...w];if(u.id!=="C2")a[1]=0;const total=a.reduce((s,x)=>s+x,0);return[p,round(r.ratings.reduce((s,x,i)=>s+x*a[i],0)*100/(4*total),4)]})):null;
 return {technology:r.technology,status,scores,taskFit:r.ratings?r.ratings[0]:null};
 });
 const full=revised.filter(r=>r.status==="DESIGN_CANDIDATE_NO_PRODUCTION");
 const rankings=Object.fromEntries(Object.keys(profiles).map(k=>[k,[...full].sort((a,b)=>b.scores[k]-a.scores[k]||a.technology.localeCompare(b.technology)).map(x=>({technology:x.technology,score:x.scores[k]}))]));
 // perturb weights on each criterion by +/- 25% of its value and renormalize; tie retained explicitly
 let topCounts={};let runs=0,ties=0;
 for(const w0 of Object.values(profiles))for(let j=0;j<criteria.length;j++)for(const f of [.75,1.25]){
 if(u.id!=="C2"&&j===1)continue;
 let w=[...w0];if(u.id!=="C2")w[1]=0;w[j]*=f;const den=w.reduce((a,b)=>a+b,0);
 let rr=full.map(x=>({tech:x.technology,score:rows.find(z=>z.technology===x.technology).ratings.reduce((s,v,i)=>s+v*w[i],0)/den})).sort((a,b)=>b.score-a.score);
 if(!rr.length)continue;runs++;const tied=rr.filter(x=>Math.abs(x.score-rr[0].score)<1e-10);if(tied.length>1)ties++;
 for(const x of tied)topCounts[x.tech]=(topCounts[x.tech]||0)+1;
 }
 check("MCDA_VETO_"+u.id,rankings.base.every(x=>revised.find(r=>r.technology===x.technology).status==="DESIGN_CANDIDATE_NO_PRODUCTION"));
 return {case:u.id,name:u.name,rows:revised,rankings,weightPerturbations:{runs,topCounts,ties},production:"NOT_VALIDATED"};
 });
 check("MCDA_CASES",decisions.length===6);check("MCDA_MCP",decisions.every(c=>c.rows.find(r=>r.technology==="MCP").status==="ENABLER_NOT_ALTERNATIVE"));
 return {version:"1.1",method:"independent recomputation + case completeness sensitivity; non-predictive criterion removed and renormalized outside C2; ordinal scores subjective",financial:{baseline,cases,switches,realized},mcda:decisions,qa:{total:checks.length,pass:checks.filter(x=>x.pass).length,checks}};
}
const res=JSON.parse(readFileSync(new URL('./RESULTS.json',import.meta.url),'utf8')),fix=JSON.parse(readFileSync(new URL('./FIXTURES.json',import.meta.url),'utf8'));const a=audit(res,fix),b=audit(res,fix),same=JSON.stringify(a)===JSON.stringify(b);a.qa.checks.push({id:'AUDIT_REPEAT_EXACT',pass:same});a.qa.total++;a.qa.pass+=+same;console.log(JSON.stringify(a,null,2));
