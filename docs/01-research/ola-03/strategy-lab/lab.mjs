// FOI-STRATEGY-LAB-001, V1.0 isolated fictional transformation portfolio.
function run(){
 const Q=[],ck=(g,id,a,e)=>Q.push({group:g,id,actual:a,expected:e,pass:JSON.stringify(a)===JSON.stringify(e)}),round=(x,n=6)=>Number(x.toFixed(n));
 // Fictional shared process portfolio: same monthly eligible workflow universe, not R13 MVP.
 const initiatives=[
 {id:"I01",name:"Baseline and data reconciliation",mandatory:true,reach:800,impact:2,confidence:.8,effort:2,value:8,criticality:8,riskReduction:13,size:5,deps:[],gate:"RESEARCH"},
 {id:"I02",name:"Privacy and access evidence",mandatory:true,reach:800,impact:2,confidence:.8,effort:2,value:8,criticality:13,riskReduction:13,size:5,deps:[],gate:"RESEARCH"},
 {id:"I03",name:"Workflow and exception visibility",reach:700,impact:2,confidence:.8,effort:2,value:8,criticality:5,riskReduction:5,size:5,deps:["I01","I02"],gate:"RESEARCH"},
 {id:"I04",name:"Deterministic document triage",reach:650,impact:3,confidence:.8,effort:3,value:13,criticality:8,riskReduction:5,size:8,deps:["I01","I02"],gate:"RESEARCH"},
 {id:"I05",name:"Review training and SOP",reach:500,impact:2,confidence:.8,effort:1.5,value:8,criticality:8,riskReduction:8,size:3,deps:["I03"],gate:"RESEARCH"},
 {id:"I06",name:"Predictive review experiment",reach:400,impact:2,confidence:.5,effort:4,value:8,criticality:3,riskReduction:5,size:8,deps:["I01","I02"],gate:"DATA_AUDIT_REQUIRED"},
 {id:"I07",name:"Evidence-bound copilot experiment",reach:500,impact:2,confidence:.5,effort:4,value:8,criticality:3,riskReduction:5,size:8,deps:["I01","I02","I04"],gate:"EVIDENCE_AND_PROVIDER_REQUIRED"},
 {id:"I08",name:"Autonomous disbursement",reach:800,impact:3,confidence:1,effort:.5,value:13,criticality:13,riskReduction:3,size:1,deps:["I02"],gate:"PROHIBITED"},
 {id:"I09",name:"Benefits attribution and independent review",mandatory:true,reach:700,impact:1,confidence:.8,effort:2,value:5,criticality:5,riskReduction:13,size:5,deps:["I03","I04","I05"],gate:"RESEARCH"}
 ];
 const rice=x=>x.reach*x.impact*x.confidence/x.effort,wsjf=x=>(x.value+x.criticality+x.riskReduction)/x.size;
 const scores=initiatives.map(x=>({id:x.id,mandatory:!!x.mandatory,gate:x.gate,rice:round(rice(x)),wsjf:round(wsjf(x))}));
 const eligible=initiatives.filter(x=>x.gate==="RESEARCH"),ordered=(mode)=>[...eligible].sort((a,b)=>Number(!!b.mandatory)-Number(!!a.mandatory)||((mode==="rice"?rice(b)-rice(a):wsjf(b)-wsjf(a)))||a.id.localeCompare(b.id)).map(x=>x.id);
 ck("PRIORITY","I08 high raw RICE",scores.find(x=>x.id==="I08").rice,4800);
 ck("PRIORITY","no prohibited in candidate ranking",ordered("rice").includes("I08"),false);
 ck("PRIORITY","missing data gate",ordered("wsjf").includes("I06"),false);
 ck("PRIORITY","missing evidence gate",ordered("rice").includes("I07"),false);
 ck("PRIORITY","mandatory first in priority list",ordered("rice").slice(0,3).every(x=>eligible.find(y=>y.id===x).mandatory===true),true);
 const perturb=[];for(const f of [.75,1,1.25])for(const c of [.5,.8,1]){let alt=eligible.filter(x=>!x.mandatory).map(x=>({id:x.id,rice:round(rice({...x,effort:x.id==="I04"?x.effort*f:x.effort,confidence:x.id==="I04"?c:x.confidence}))})).sort((a,b)=>b.rice-a.rice||a.id.localeCompare(b.id));perturb.push({effortMultiplierI04:f,confidenceI04:c,rank:alt})}
 ck("PRIORITY","sensitivity combinations",perturb.length,9);ck("PRIORITY","sensitivity changes winner",new Set(perturb.map(x=>x.rank[0].id)).size>1,true);
 // Hypothetical research document work, two pools, duration in working weeks. No real launch/deploy or deadline.
 const tasks=[
 {id:"T01",initiative:"I01",pool:"ANALYSIS",dur:2,deps:[]},
 {id:"T02",initiative:"I02",pool:"ASSURANCE",dur:2,deps:[]},
 {id:"T03",initiative:"I03",pool:"ANALYSIS",dur:2,deps:["T01","T02"]},
 {id:"T04",initiative:"I04",pool:"ANALYSIS",dur:3,deps:["T01","T02"]},
 {id:"T05",initiative:"I05",pool:"ASSURANCE",dur:1,deps:["T03"]},
 {id:"T06",initiative:"I09",pool:"ASSURANCE",dur:2,deps:["T03","T04","T05"]},
 {id:"T07",initiative:"I09",pool:"ANALYSIS",dur:1,deps:["T06"]}
 ];
 function schedule(mode,cap,overrun=0){
  const complete=new Set(),running=[],rows=[],weekly=[];let week=1;
  while(complete.size<tasks.length&&week<=52){
   for(let i=running.length-1;i>=0;i--)if(running[i].end<week){complete.add(running[i].id);running.splice(i,1)}
   const rank=ordered(mode);
   let ready=tasks.filter(t=>!complete.has(t.id)&&!running.some(x=>x.id===t.id)&&t.deps.every(d=>complete.has(d))).sort((a,b)=>rank.indexOf(a.initiative)-rank.indexOf(b.initiative)||a.id.localeCompare(b.id));
   for(const t of ready){if(running.length>=cap.wip||running.filter(x=>x.pool===t.pool).length>=cap[t.pool])continue;const d=t.dur+(t.id==="T04"?overrun:0);const s={...t,start:week,end:week+d-1,actualDur:d};rows.push(s);running.push(s)}
   if(complete.size===tasks.length)break;
   weekly.push({week,wip:running.length,analysis:running.filter(x=>x.pool==="ANALYSIS").length,assurance:running.filter(x=>x.pool==="ASSURANCE").length,active:running.map(x=>x.id).sort(),completedAtStart:complete.size});
   if(!running.length&&complete.size<tasks.length)throw Error("deadlock");
   week++;
  }
  return {mode,cap,overrun,makespan:Math.max(...rows.map(x=>x.end)),rows,weekly,done:rows.length===tasks.length};
 }
 const schedules=[schedule("rice",{ANALYSIS:1,ASSURANCE:1,wip:2}),schedule("wsjf",{ANALYSIS:1,ASSURANCE:1,wip:2}),schedule("rice",{ANALYSIS:2,ASSURANCE:1,wip:3}),schedule("rice",{ANALYSIS:1,ASSURANCE:1,wip:2},2),schedule("rice",{ANALYSIS:1,ASSURANCE:1,wip:1})];
 for(let i=0;i<schedules.length;i++){const s=schedules[i];ck("FLOW","complete "+i,s.done,true);ck("FLOW","dependencies "+i,s.rows.every(x=>x.deps.every(d=>s.rows.find(z=>z.id===d).end<x.start)),true);ck("FLOW","caps "+i,s.weekly.every(x=>x.wip<=s.cap.wip&&x.analysis<=s.cap.ANALYSIS&&x.assurance<=s.cap.ASSURANCE),true);ck("FLOW","conserve work "+i,s.weekly.reduce((a,w)=>a+w.wip,0),s.rows.reduce((a,w)=>a+w.actualDur,0))}
 ck("FLOW","serial lower WIP does not beat baseline",schedules[4].makespan>=schedules[0].makespan,true);ck("FLOW","overrun not shorter",schedules[3].makespan>=schedules[0].makespan,true);
 // Operational flow ledger: week-index boundary convention [start, finish), WIP at week-end.
 const flow=[{id:"C1",start:1,finish:3},{id:"C2",start:1,finish:5},{id:"C3",start:2,finish:4},{id:"C4",start:4,finish:null},{id:"C5",start:5,finish:null}];
 const cut=5;const active=flow.filter(x=>x.start<=cut&&(x.finish===null||x.finish>cut)),finished=flow.filter(x=>x.finish!==null&&x.finish<=cut);
 const flowMetrics={cut,wip:active.length,throughputCumulative:finished.length,cycleTimeWeeks:finished.map(x=>x.finish-x.start),ageWeeks:active.map(x=>cut-x.start),starts:flow.filter(x=>x.start<=cut).length};
 ck("FLOW_METRICS","WIP",flowMetrics.wip,2);ck("FLOW_METRICS","throughput",flowMetrics.throughputCumulative,3);ck("FLOW_METRICS","cycle time",flowMetrics.cycleTimeWeeks,[2,4,2]);ck("FLOW_METRICS","age unfinished",flowMetrics.ageWeeks,[1,0]);ck("FLOW_METRICS","conservation",flowMetrics.starts-flowMetrics.throughputCumulative,flowMetrics.wip);
 // Benefits register distinct from financial scenarios. Only evidence-linked verified incremental cash may be posted in this educational policy.
 const claims=[
 {id:"B01",period:"M1",scope:"batchA",component:"external_invoice",kind:"CASH",amount:120000,verified:true,causal:true,approved:true,source:"E1"},
 {id:"B02",period:"M1",scope:"batchA",component:"external_invoice",kind:"CASH",amount:120000,verified:true,causal:true,approved:true,source:"E1"},
 {id:"B03",period:"M1",scope:"batchB",component:"minutes",kind:"CAPACITY",amount:200000,verified:true,causal:true,approved:true,source:"E2"},
 {id:"B04",period:"M1",scope:"batchC",component:"gross_principal",kind:"PRINCIPAL",amount:10000000,verified:true,causal:true,approved:true,source:"E3"},
 {id:"B05",period:"M1",scope:"batchD",component:"estimated_loss",kind:"EXPECTED_LOSS",amount:500000,verified:false,causal:false,approved:false,source:null},
 {id:"B06",period:"M1",scope:"batchE",component:"external_invoice",kind:"CASH",amount:80000,verified:false,causal:true,approved:false,source:null},
 {id:"B07",period:"M2",scope:"batchA",component:"external_invoice",kind:"CASH",amount:90000,verified:true,causal:true,approved:true,source:"E4"},
 {id:"B08",period:"M1",scope:"batchF",component:"external_invoice",kind:"CASH",amount:50000,verified:true,causal:false,approved:true,source:"E5"},
 {id:"B09",period:"M1",scope:"batchA",component:"external_invoice",kind:"CASH",amount:100000,verified:true,causal:true,approved:true,source:"E6"}
 ];
 const seen=new Map(),benefitRows=[];for(const b of claims){let status;if(b.kind!=="CASH")status="NON_CASH_SEPARATE";else if(!b.verified||!b.causal||!b.approved||!b.source)status="HOLD_EVIDENCE";else{const key=[b.period,b.scope,b.component].join("|");if(seen.has(key))status=seen.get(key).amount===b.amount&&seen.get(key).source===b.source?"DUPLICATE":"CONFLICT";else{seen.set(key,b);status="FIXTURE_VERIFIED_CASH"}}benefitRows.push({id:b.id,status,amount:b.amount})}
 const benefitTotal=benefitRows.filter(b=>b.status==="FIXTURE_VERIFIED_CASH").reduce((a,b)=>a+b.amount,0);
 ck("BENEFITS","duplicate",benefitRows[1].status,"DUPLICATE");ck("BENEFITS","capacity separate",benefitRows[2].status,"NON_CASH_SEPARATE");ck("BENEFITS","principal excluded",benefitRows[3].status,"NON_CASH_SEPARATE");ck("BENEFITS","missing evidence",benefitRows[5].status,"HOLD_EVIDENCE");ck("BENEFITS","causality missing",benefitRows[7].status,"HOLD_EVIDENCE");ck("BENEFITS","conflicting claim",benefitRows[8].status,"CONFLICT");ck("BENEFITS","provisional total v1",benefitTotal,210000);
 // OKR signals: no denominator -> N/D; guardrail override. D6 only.
 const weeks=[{week:1,eligible:200,used:80,reviewed:80,errors:0,exposure:0},{week:2,eligible:200,used:100,reviewed:95,errors:1,exposure:0},{week:3,eligible:0,used:0,reviewed:0,errors:0,exposure:0},{week:4,eligible:200,used:140,reviewed:140,errors:0,exposure:1}];
 const weekly=weeks.map(x=>({...x,adoption:x.eligible?round(x.used/x.eligible):null,reviewCoverage:x.used?round(x.reviewed/x.used):null,decision:x.exposure>0?"BLOCK_CRITICAL":x.eligible===0?"N/D":x.reviewed!==x.used?"HOLD_REVIEW":"TRACK_ONLY"}));
 ck("OKR","week1 adoption",weekly[0].adoption,.4);ck("OKR","no eligible",weekly[2].adoption,null);ck("OKR","review coverage",weekly[1].reviewCoverage,.95);ck("OKR","missing review holds",weekly[1].decision,"HOLD_REVIEW");ck("OKR","critical overrides adoption",weekly[3].decision,"BLOCK_CRITICAL");
 // Business case independent of canonical scenarios. Shared horizon/ramp and CLP-cent integer cash flow.
 const cfg={eligible:800,horizon:24,I:2300000,F:180000,v:150,reviewPercent:25,reviewCLP:500,annualPct:15,unitGross:1600,minutesBaseline:12,minutesNew:7,reviewMinutes:3,tdabc:200};
 const scenarios=[{id:"base",adoption:60,realization:100,delay:0,annual:15},{id:"partial",adoption:60,realization:50,delay:0,annual:15},{id:"delay",adoption:60,realization:100,delay:3,annual:15},{id:"adverse",adoption:30,realization:50,delay:3,annual:20},{id:"optimistic",adoption:80,realization:100,delay:0,annual:10},{id:"zero",adoption:60,realization:0,delay:0,annual:15}];
 function finance(s){let flows=[-cfg.I],detail=[],gross=0,cost=cfg.I,cap=0;const k=(1+s.annual/100)**(1/12)-1;
 for(let t=1;t<=cfg.horizon;t++){let ramp=t<=s.delay?0:t===s.delay+1?.5:t===s.delay+2?.75:1,n=cfg.eligible*s.adoption/100*ramp;
 const B=BigInt(n)*BigInt(cfg.unitGross)*BigInt(s.realization),V=BigInt(n)*BigInt(cfg.v)*100n,R=BigInt(n)*BigInt(cfg.reviewPercent)*BigInt(cfg.reviewCLP),F=BigInt(cfg.F)*100n,net=B-V-R-F;
 const capMinutes=n*(cfg.minutesBaseline-cfg.minutesNew-cfg.reviewPercent/100*cfg.reviewMinutes);
 detail.push({t,n,gross:Number(B)/100,variable:Number(V)/100,review:Number(R)/100,fixed:cfg.F,net:Number(net)/100,capacityMinutes:capMinutes});flows.push(Number(net)/100);gross+=Number(B)/100;cost+=Number(V+R+F)/100;cap+=capMinutes}
 const npv=(k)=>flows.reduce((a,x,i)=>a+x/(1+k)**i,0);
 const pb=disc=>{let accum=flows[0];for(let i=1;i<flows.length;i++){let z=flows[i]/(disc?(1+k)**i:1);if(accum<0&&accum+z>=0)return round(i-1-accum/z);accum+=z}return null};
 const ns=flows.filter(x=>x!==0),changes=ns.slice(1).filter((x,i)=>Math.sign(x)!==Math.sign(ns[i])).length;let irr=null;if(changes===1&&npv(-.99)>0&&npv(100)<0){let l=-.99,h=100;for(let i=0;i<120;i++){let m=(l+h)/2;if(npv(m)>0)l=m;else h=m}irr=round((l+h)/2,10)}
 const pvN=detail.reduce((a,x)=>a+x.n/(1+k)**x.t,0),pvCost=cfg.I+detail.reduce((a,x)=>a+(x.variable+x.review+x.fixed)/(1+k)**x.t,0);
 return{...s,flows,detail,gross,cost,tco:cost,npv:round(npv(k),2),roi:round((gross-cost)/cost,8),irrMonthly:irr,payback:pb(false),discountedPayback:pb(true),breakEvenGrossPerAdopted:pvN?round(pvCost/pvN,4):null,breakEvenRealization:pvN?round(pvCost/(pvN*cfg.unitGross),6):null,capacityHours:round(cap/60),capacityValueNotCash:cap*cfg.tdabc,salarySavings:0};
 }
 const finances=scenarios.map(finance);
 ck("FIN","6 scenarios",finances.length,6);ck("FIN","zero benefit negative",finances.find(x=>x.id==="zero").npv<0,true);ck("FIN","delay reduces VAN",finances.find(x=>x.id==="delay").npv<finances.find(x=>x.id==="base").npv,true);ck("FIN","cash identity",finances.every(x=>x.flows.reduce((a,b)=>a+b,0)===x.gross-x.cost),true);ck("FIN","salary zero",finances.every(x=>x.salarySavings===0),true);ck("FIN","discounted PB not earlier",finances.every(x=>x.discountedPayback===null||x.payback!==null&&x.discountedPayback>=x.payback),true);ck("FIN","IRR roots",finances.every(x=>x.irrMonthly===null||Math.abs(x.flows.reduce((s,f,t)=>s+f/(1+x.irrMonthly)**t,0))<.1),true);
 const groups=Object.fromEntries([...new Set(Q.map(x=>x.group))].map(g=>[g,{pass:Q.filter(x=>x.group===g&&x.pass).length,total:Q.filter(x=>x.group===g).length}]));
 return {id:"FOI-STRATEGY-LAB-001",version:"1.0",fixtures:{initiatives,tasks,flow,claims,weeks,cfg,scenarios},results:{groups,scores,riceEligible:ordered("rice"),wsjfEligible:ordered("wsjf"),perturb,schedules,flowMetrics,benefitRows,benefitTotal,weekly,finances,productionGate:"BLOCK",mvpSelected:false},qa:{total:Q.length,pass:Q.filter(x=>x.pass).length,checks:Q}};
}
const a=run(),b=run(),same=JSON.stringify(a)===JSON.stringify(b);a.qa.checks.push({group:'REPRO',id:'repeat',actual:same,expected:true,pass:same});a.qa.total++;a.qa.pass+=+same;console.log(JSON.stringify(a,null,2));
