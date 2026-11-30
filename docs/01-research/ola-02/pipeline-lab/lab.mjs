// FOI-PIPELINE-LAB-001. D6/D5 research; Node >=18. No API, broker, DB, infra.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
function run(inputs){
 const read=p=>JSON.parse(inputs[p]),sum=x=>x.reduce((a,b)=>a+b,0),clone=x=>JSON.parse(JSON.stringify(x)),canonical=x=>x===null||typeof x!=="object"?JSON.stringify(x):Array.isArray(x)?"["+x.map(canonical).join(",")+"]":"{"+Object.keys(x).sort().map(k=>JSON.stringify(k)+":"+canonical(x[k])).join(",")+"}",pct=(n,d)=>d>0?100*n/d:null;
 const tests=[];function check(name,actual,expected,tol=1e-8){const pass=typeof expected==="number"?typeof actual==="number"&&Math.abs(actual-expected)<=tol:canonical(actual)===canonical(expected);tests.push({name,actual,expected,pass});}
 const validDate=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 const cleanOrigin=Array.from({length:1000},(_,i)=>({tenant:"A",scenario:"PL-D6",id:"O"+String(i+1).padStart(4,"0"),currency:"CLP",version:1,schema:"1",origin:"2026-11-01",stage:"funded",nominal:10000000,discountBps:200,days:30,activeMin:i<800?12:30,evidence:"D6"}));
 const raw=[...cleanOrigin,clone(cleanOrigin[0]),clone(cleanOrigin[1]),{...cleanOrigin[999],nominal:11000000},{...cleanOrigin[0],id:"O1001",nominal:null},{...cleanOrigin[0],id:"O1002",schema:"2"},{...cleanOrigin[0],id:"O1003",origin:"2026-02-30"},{...cleanOrigin[0],id:"O1004",tenant:"B"},{...cleanOrigin[0],id:"O1005",stage:"offer"}];
 function classify(rows){
  const groups=new Map(),audit=[],clean=[];
  rows.forEach((r,i)=>{
   const emit=(status,reason)=>audit.push({rawIndex:i+1,id:r.id,status,reason});
   if(r.tenant!=="A"||r.scenario!=="PL-D6"||r.stage!=="funded"){emit("OUT_OF_SCOPE","tenant/scenario/stage");return}
   if(r.schema!=="1"){emit("QUARANTINE","UNKNOWN_SCHEMA");return}
   if(!r.id||r.evidence!=="D6"||r.currency!=="CLP"||r.version!==1||!validDate(r.origin)||!Number.isSafeInteger(r.nominal)||r.nominal<=0||r.discountBps!==200||r.days!==30||![12,30].includes(r.activeMin)){emit("QUARANTINE","CONTRACT_V1");return}
   const k=canonical([r.tenant,r.scenario,r.currency,r.id,r.version]);if(!groups.has(k))groups.set(k,[]);groups.get(k).push({r,i});
  });
  for(const g of groups.values()){
   if(new Set(g.map(x=>canonical(x.r))).size>1){g.forEach(({r,i})=>audit.push({rawIndex:i+1,id:r.id,status:"QUARANTINE",reason:"KEY_PAYLOAD_CONFLICT"}));continue}
   clean.push(g[0].r);g.forEach(({r,i},j)=>audit.push({rawIndex:i+1,id:r.id,status:j?"DUPLICATE":"ACCEPTED",reason:j?"EXACT_REDELIVERY":"VALID"}))
  }
  audit.sort((a,b)=>a.rawIndex-b.rawIndex);clean.sort((a,b)=>a.id.localeCompare(b.id));const counts={raw:rows.length,accepted:0,duplicate:0,quarantine:0,out_of_scope:0};for(const a of audit)counts[a.status.toLowerCase()]++;return {clean,audit,counts}
 }
 const dirty=classify(raw),fixed=classify(cleanOrigin);
 const manifest={dataset:"PL-D6",tenant:"A",currency:"CLP",snapshot:"SRC-V2",expectedUnique:1000,expectedNominal:10000000000,evidence:"D6",sourceAuthority:"simulated upstream independent control totals"};
 const finance=rows=>{const v=rows.map(r=>{const income=r.nominal*r.discountBps/10000,disb=r.nominal-income,debt=disb*.8,funding=debt*.12*r.days/360,el=r.nominal*.01*.4,cv=12000,mc1=income-funding-el-cv;return {id:r.id,nominal:r.nominal,disb,income,funding,el,cv,mc1,active:r.activeMin,tdabc:r.activeMin*200}});const s=Object.fromEntries(["nominal","disb","income","funding","el","cv","mc1","active","tdabc"].map(k=>[k,sum(v.map(r=>r[k]))]));return {...s,n:v.length,mc2:s.mc1-s.tdabc,idle:4800000-s.tdabc,result:s.mc1-34800000}};
 const gate=(d,m,sourceComplete=true)=>({pass:sourceComplete&&d.counts.quarantine===0&&d.counts.accepted===m.expectedUnique&&sum(d.clean.map(r=>r.nominal))===m.expectedNominal,reasons:[...(!sourceComplete?["SOURCE_INCOMPLETE"]:[]),...(d.counts.quarantine?["QUARANTINE"]:[]),...(d.counts.accepted!==m.expectedUnique?["COUNT_MISMATCH"]:[]),...(sum(d.clean.map(r=>r.nominal))!==m.expectedNominal?["NOMINAL_MISMATCH"]:[])]});
 const firstGate=gate(dirty,manifest),nextGate=gate(fixed,manifest),pl=finance(fixed.clean);
 // Logical publication: copy-on-write fixture; all data held in memory. Raw versions retained separately.
 const initial={checkpoint:null,published:[],runs:[]};
 function publish(s,logicalId,snapshot,d,m,fail=false,complete=true){
  const sig=canonical({snapshot,rows:d.clean,counts:d.counts,audit:d.audit,manifest:m,complete,rule:"FOI-ORIGIN-V1"}),prior=s.runs.find(r=>r.id===logicalId);
  if(prior)return {state:s,status:prior.signature===sig?"IDEMPOTENT":"ID_CONFLICT"};
  const g=gate(d,m,complete);if(!g.pass)return {state:s,status:"BLOCKED",reasons:g.reasons};
  if(fail)return {state:s,status:"INJECTED_FAILURE"};
  const n=clone(s);n.published.push({id:logicalId,snapshot,metrics:finance(d.clean),rowIds:d.clean.map(r=>r.id)});n.checkpoint=snapshot;n.runs.push({id:logicalId,signature:sig});return {state:n,status:"PUBLISHED"}
 }
 const p0=publish(initial,"RUN-1","SRC-V1",dirty,manifest),p1=publish(initial,"RUN-2","SRC-V2",fixed,manifest,true),p2=publish(p1.state,"RUN-2","SRC-V2",fixed,manifest),p3=publish(p2.state,"RUN-2","SRC-V2",fixed,manifest),p4=publish(p2.state,"RUN-2","SRC-V3",fixed,manifest),p5=publish(p2.state,"RUN-3","SRC-V3",fixed,manifest,false,false);
 const history={statuses:[p0.status,p1.status,p2.status,p3.status,p4.status,p5.status],checkpoint:p2.state.checkpoint,publicationCount:p2.state.published.length,blockedReasons:p0.reasons,unchanged:[p0.state===initial,p1.state===initial,p3.state===p2.state,p4.state===p2.state,p5.state===p2.state]};
 const lineage=fixed.clean.map((r,i)=>({output:"CURATED-PL-D6-V1",rowId:r.id,inputSnapshot:"SRC-V2",rawIndex:i+1,job:"normalize-origin",run:"RUN-2",rule:"FOI-ORIGIN-V1",evidence:"D6"}));
 const aggregateLineage={output:"FOI-KPI-FIN-01",dataset:"CURATED-PL-D6-V1",publication:"RUN-2",formula:"SUM(nominal)",catalogVersion:"1.0",inputCount:lineage.length,rawSnapshot:"SRC-V2",value:pl.nominal,unit:"CLP",grain:"1 operation = 1 right in fixture",rule:"FOI-ORIGIN-V1",evidence:"D5 on D6"};
 // Paginated API responses: deterministic mock, no network, no sleep, no authentication.
 const normalPages={START:[{code:429,retryAfter:2},{code:200,snapshot:"S1",ids:["A","B"],next:"C2"}],C2:[{code:503},{code:200,snapshot:"S1",ids:["C","D"],next:"C3"}],C3:[{code:200,snapshot:"S1",ids:["E"],next:null}]};
 function extract(pages,expected=5,maxAttempts=3){
  let cursor="START",snapshot=null,items=[],seen=new Set(),attempts=[],waits=[],pageCount=0;
  const stop=(status)=>({status,items:[],observed:items.length,pageCount,attempts,waits,checkpoint:null});
  while(cursor!==null){
   if(seen.has(cursor))return stop("CURSOR_LOOP");seen.add(cursor);
   const rs=pages[cursor];if(!rs)return stop("MISSING_PAGE");let resp=null;
   for(let i=0;i<maxAttempts;i++){const r=rs[Math.min(i,rs.length-1)];attempts.push({cursor,attempt:i+1,code:r.code});if(r.code===200){resp=r;break}if(![429,503].includes(r.code))return stop("NON_RETRYABLE");if(i+1<maxAttempts)waits.push(r.retryAfter??2**(i+2))}
   if(!resp)return stop("RETRY_EXHAUSTED");if(snapshot!==null&&resp.snapshot!==snapshot)return stop("SNAPSHOT_CHANGED");snapshot=resp.snapshot;
   if(!Array.isArray(resp.ids)||resp.ids.some(id=>typeof id!=="string"||!id))return stop("BAD_PAGE");
   if(resp.ids.some(id=>items.includes(id))||new Set(resp.ids).size!==resp.ids.length)return stop("DUPLICATE_PAGE_ITEM");
   items.push(...resp.ids);cursor=resp.next;pageCount++;
  }
  if(items.length!==expected)return stop("COVERAGE_MISMATCH");return {status:"COMPLETE",items,pageCount,attempts,waits,checkpoint:snapshot};
 }
 const api={ok:extract(normalPages),loop:extract({...normalPages,C3:[{code:200,snapshot:"S1",ids:["E"],next:"C2"}]}),auth:extract({START:[{code:401}]}),change:extract({...normalPages,C3:[{code:200,snapshot:"S2",ids:["E"],next:null}]}),missing:extract({...normalPages,C3:[{code:200,snapshot:"S1",ids:[],next:null}]}),exhausted:extract({START:[{code:503}]}),noPage:extract({START:[{code:200,snapshot:"S1",ids:["A"],next:"UNKNOWN"}]}),duplicate:extract({...normalPages,C3:[{code:200,snapshot:"S1",ids:["A"],next:null}]})};
 // Event delivery, source sequence and late revisions. Not an actual message broker.
 const event=(id,version,effective,known,value)=>({source:"limit-demo",tenant:"A",currency:"CLP",object:"L1",id,version,effective,known,value,evidence:"D6"});
 const e1=event("E1",1,"2026-11-01","2026-11-01",10000000),e2=event("E2",2,"2026-11-10","2026-11-20",12000000);
 function collect(deliveries){
  const byId=new Map(),errors=[],duplicates=[];for(const r of deliveries){const k=canonical([r.source,r.tenant,r.currency,r.id]);if(byId.has(k)){if(canonical(byId.get(k))===canonical(r))duplicates.push(r.id);else errors.push({id:r.id,reason:"PAYLOAD_CONFLICT"});}else byId.set(k,r)}
  const rs=[...byId.values()].filter(r=>!errors.some(e=>e.id===r.id));return {events:rs.sort((a,b)=>a.version-b.version),duplicates,errors};
 }
 const ec=collect([e2,e1,e2]),conflict=collect([e1,e2,{...e2,value:13000000}]);
 const asOf=(rs,valid,known)=>{const a=rs.filter(e=>e.effective<=valid&&e.known<=known).sort((x,y)=>y.version-x.version);return a[0]?.value??null};
 // Toy watermark: monotonic max event timestamp minus 2 minutes, initial no watermark.
 const stream=[{id:"S1",minute:5},{id:"S2",minute:10},{id:"S3",minute:7},{id:"S4",minute:15},{id:"S5",minute:14}];let max=-Infinity;const windows=[];
 for(const r of stream){const prior=max===-Infinity?null:max-2;windows.push({...r,watermarkBefore:prior,late:prior!==null&&r.minute<prior,windowStart:Math.floor(r.minute/5)*5});max=Math.max(max,r.minute)}
 const events={accepted:ec.events,duplicates:ec.duplicates,conflicts:conflict.errors,conflictSurvivors:conflict.events.map(e=>e.id),original:asOf(ec.events,"2026-11-15","2026-11-15"),restated:asOf(ec.events,"2026-11-15","2026-11-25"),early:asOf(ec.events,"2026-11-05","2026-11-25"),beforeCoverage:asOf(ec.events,"2026-10-01","2026-11-25"),windows,lateCount:windows.filter(r=>r.late).length};
 // Audit existing CSV: narrow parser deliberately validates simple no-quote fixture; no arbitrary CSV claims.
 function parseSimple(s){const ls=s.trimEnd().split(/\r?\n/),h=ls.shift().split(",");return ls.map((l,i)=>{if(l.includes('"'))throw Error("quoted CSV not supported by this fixture parser");const v=l.split(",");if(v.length!==h.length)throw Error("bad row "+i);return Object.fromEntries(h.map((k,j)=>[k,v[j]]))})}
 const originalEvents=parseSimple(inputs["lab/events_raw.csv"]),savedClean=parseSimple(inputs["lab/events_clean.csv"]),seen=new Map(),auditPM=[],pmClean=[];
 originalEvents.forEach((r,i)=>{let status="ACCEPTED";if(!r.event_id||!r.case_id||!r.activity||!r.timestamp||!Number.isFinite(Date.parse(r.timestamp))||!Number.isInteger(Number(r.seq))||Number(r.seq)<=0||r.evidence!=="D6")status="QUARANTINE";else if(seen.has(r.event_id)){status=canonical(seen.get(r.event_id))===canonical(r)?"DUPLICATE":"CONFLICT"}else{seen.set(r.event_id,r);pmClean.push(r)}auditPM.push({rawIndex:i+1,id:r.event_id,status})});
 const caseGroups=new Map();for(const r of pmClean){if(!caseGroups.has(r.case_id))caseGroups.set(r.case_id,[]);caseGroups.get(r.case_id).push(r)}
 const edgeMap=new Map();let critical=0,transitions=0;for(const rs of caseGroups.values()){rs.sort((a,b)=>Number(a.seq)-Number(b.seq));const activities=rs.map(r=>r.activity),f=activities.indexOf("funding_confirmed"),a=activities.indexOf("funding_authorized");if(f>=0&&(a<0||a>f))critical++;for(let i=1;i<rs.length;i++){const k=activities[i-1]+">"+activities[i];edgeMap.set(k,(edgeMap.get(k)||0)+1);transitions++}}
 const pmPrior=read("lab/RESULTS.json").metrics,pm={raw:originalEvents.length,accepted:pmClean.length,duplicates:auditPM.filter(r=>r.status==="DUPLICATE").length,quarantine:auditPM.filter(r=>r.status==="QUARANTINE").length,conflicts:auditPM.filter(r=>r.status==="CONFLICT").length,cases:caseGroups.size,edges:edgeMap.size,transitions,critical,exactClean:canonical(pmClean)===canonical(savedClean),oldMetrics:pmPrior,quarantineRows:auditPM.filter(r=>r.status!=="ACCEPTED")};
 // Financial reconciliation from independently stored R05-C detailed fixture.
 const previous=read("bi-lab/RESULTS.json").reconciliation.initial.detail;
 const bank=previous.filter(r=>r.bank!==null).map(r=>({id:r.id,amount:r.bank})),book=previous.filter(r=>r.book!==null).map(r=>({id:r.id,amount:r.book}));
 function reconcile(a,b,coverage=true){if(!coverage)return {status:"BLOCKED_INCOMPLETE",net:null,gross:null,exceptions:null};if(new Set(a.map(r=>r.id)).size!==a.length||new Set(b.map(r=>r.id)).size!==b.length)return {status:"BLOCKED_KEY",net:null,gross:null,exceptions:null};const ids=[...new Set([...a,...b].map(r=>r.id))].sort();const details=ids.map(id=>{const aa=a.find(r=>r.id===id),bb=b.find(r=>r.id===id);return {id,bank:aa?.amount??null,book:bb?.amount??null,delta:(aa?.amount??0)-(bb?.amount??0),match:!!aa&&!!bb&&aa.amount===bb.amount}});const net=sum(details.map(r=>r.delta)),gross=sum(details.map(r=>Math.abs(r.delta))),exceptions=details.filter(r=>!r.match).length;return {status:exceptions?"BLOCKED_RECON":"PASS",bankTotal:sum(a.map(r=>r.amount)),bookTotal:sum(b.map(r=>r.amount)),net,gross,exceptions,details}}
 const rec={initial:reconcile(bank,book),resolved:reconcile(bank,bank.map(clone)),missing:reconcile(bank,[],false),dup:reconcile([...bank,bank[0]],book)};
 // Quality measures on explicitly scoped, independent fixtures; numerator and denominator retained.
 const fields=[{id:"Q1",currency:"CLP",amount:100,stage:"funded",approval:"A1"},{id:"Q2",currency:"CLP",amount:null,stage:"funded",approval:"A2"},{id:"Q3",currency:"MXN",amount:100,stage:"offer",approval:null},{id:"Q4",currency:"CLP",amount:200,stage:"funded",approval:null}];
 const checksField=fields.flatMap(r=>[{field:"id",valid:!!r.id},{field:"currency",valid:r.currency==="CLP"},{field:"amount",valid:Number.isSafeInteger(r.amount)&&r.amount>0},...(r.stage==="funded"?[{field:"approval",valid:!!r.approval}]:[])].map(x=>({...x,id:r.id})));
 const refChecks=[true,true,true,false,true],fresh=[1,2,3,4,5],p95=a=>{if(!a.length)return null;const s=[...a].sort((x,y)=>x-y),i=(s.length-1)*.95,l=Math.floor(i);return s[l]+(s[Math.ceil(i)]-s[l])*(i-l)};
 const schedule=[{id:"J1",attempts:["FAIL","PASS"],complete:true},{id:"J2",attempts:["PASS"],complete:true},{id:"J3",attempts:["FAIL"],complete:false},{id:"J4",attempts:[],complete:false}];
 const controls=[{id:"C1",evidence:"ref1",version:"1",actor:"actor-A"},{id:"C2",evidence:"ref2",version:"1",actor:"actor-B"},{id:"C3",evidence:null,version:"1",actor:"actor-C"}];
 const dq=[
 {id:"FOI-KPI-TEC-14",n:checksField.filter(x=>x.valid).length,d:checksField.length,value:pct(checksField.filter(x=>x.valid).length,checksField.length),unit:"%",fixture:"four records; conditional approval; required fields valid"},
 {id:"FOI-KPI-TEC-15",n:pm.duplicates,d:pm.raw,value:pct(pm.duplicates,pm.raw),unit:"%",fixture:"R04-C raw event log"},
 {id:"FOI-KPI-TEC-16",n:pm.quarantine,d:pm.raw,value:pct(pm.quarantine,pm.raw),unit:"%",fixture:"R04-C raw event log"},
 {id:"FOI-KPI-TEC-17",n:refChecks.filter(Boolean).length,d:refChecks.length,value:pct(refChecks.filter(Boolean).length,refChecks.length),unit:"%",fixture:"five required relations; one invalid"},
 {id:"FOI-KPI-TEC-18",n:fresh,d:.95,value:p95(fresh),unit:"min",fixture:"five published observations; synthetic elapsed from availability"},
 {id:"FOI-KPI-TEC-19",n:schedule.filter(s=>s.complete).length,d:schedule.length,value:pct(schedule.filter(s=>s.complete).length,schedule.length),unit:"%",fixture:"four due logical runs including absent; retries not extra runs"},
 {id:"FOI-KPI-TEC-20",n:rec.initial.bankTotal,d:rec.initial.bookTotal,value:Math.abs(rec.initial.net),unit:"CLP",fixture:"R05-C net absolute; separate gross and exceptions"},
 {id:"FOI-KPI-TEC-21",n:controls.filter(c=>c.evidence&&c.version&&c.actor).length,d:controls.length,value:pct(controls.filter(c=>c.evidence&&c.version&&c.actor).length,controls.length),unit:"%",fixture:"three required controls; actors synthetic valid by definition"}
 ];
 const priorSQL=read("sql-lab/QA-SUMMARY.json"),cat=read("kpi-catalog/KPI-MASTER.json"),bi=read("bi-lab/KPI-CROSSWALK.json"),model=read("data-model-lab/MODEL.json"),map=read("data-model-lab/KPI-DATA-MAP.json"),sqlmap=read("sql-lab/KPI-SQL-COVERAGE.json");
 const ids=cat.metrics.map(m=>m.id),bpmnRows=inputs["data-model-lab/BPMN-DATA-MAP.csv"].trimEnd().split("\n").slice(1),bpmnCounts=Object.fromEntries([1,2,3,4].map(i=>["FOI-BPMN-00"+i,bpmnRows.filter(r=>r.startsWith('"FOI-BPMN-00'+i+'"')).length]));
 check("raw counts",dirty.counts,{raw:1008,accepted:999,duplicate:2,quarantine:5,out_of_scope:2});check("raw disposition conservation",sum(Object.values(dirty.counts).slice(1)),dirty.counts.raw);check("audit every raw row",new Set(dirty.audit.map(x=>x.rawIndex)).size,raw.length);check("conflict both rows quarantined",dirty.audit.filter(x=>x.reason==="KEY_PAYLOAD_CONFLICT").length,2);check("invalid date rejected",dirty.audit.find(x=>x.id==="O1003").status,"QUARANTINE");check("unknown schema isolated",dirty.audit.find(x=>x.id==="O1002").reason,"UNKNOWN_SCHEMA");check("original untouched",cleanOrigin[999].nominal,10000000);check("clean fixture",fixed.counts,{raw:1000,accepted:1000,duplicate:0,quarantine:0,out_of_scope:0});check("first gate",firstGate.pass,false);check("corrected gate",nextGate.pass,true);check("missing source gate",gate(fixed,manifest,false).pass,false);check("wrong control total gate",gate(fixed,{...manifest,expectedNominal:1}).pass,false);check("replay statuses",history.statuses,["BLOCKED","INJECTED_FAILURE","PUBLISHED","IDEMPOTENT","ID_CONFLICT","BLOCKED"]);check("all nonpublish unchanged",history.unchanged.every(Boolean),true);check("checkpoint after commit",history.checkpoint,"SRC-V2");check("single publication",history.publicationCount,1);check("lineage all output rows",lineage.length,1000);check("unique output IDs",new Set(lineage.map(r=>r.rowId)).size,1000);check("lineage valid raw refs",lineage.every(r=>cleanOrigin[r.rawIndex-1].id===r.rowId),true);check("aggregate lineage",aggregateLineage.value,10000000000);
 check("prior SQL PL crosscheck",[pl.n,pl.nominal,pl.disb,pl.income,pl.funding,pl.el,pl.cv,pl.mc1,pl.tdabc,pl.mc2,pl.result],priorSQL.results.L1_pl[0]);check("TDABC reconciliation",pl.tdabc+pl.idle,4800000);check("P&L reconciliation",pl.mc2-pl.idle-30000000,pl.result);check("fixed source count",pl.n,manifest.expectedUnique);check("PL result",pl.result,34800000);
 check("API completion",api.ok.status,"COMPLETE");check("API exact count",api.ok.items,["A","B","C","D","E"]);check("API attempt count",api.ok.attempts.length,5);check("API pages",api.ok.pageCount,3);check("API waits",api.ok.waits,[2,4]);check("API loop",api.loop.status,"CURSOR_LOOP");check("API auth no retry",api.auth.attempts.length,1);check("API auth status",api.auth.status,"NON_RETRYABLE");check("API unstable snapshot",api.change.status,"SNAPSHOT_CHANGED");check("API completeness",api.missing.status,"COVERAGE_MISMATCH");check("API bounded retry",api.exhausted.status,"RETRY_EXHAUSTED");check("API retry count",api.exhausted.attempts.length,3);check("API missing page",api.noPage.status,"MISSING_PAGE");check("API duplicate across pages",api.duplicate.status,"DUPLICATE_PAGE_ITEM");check("API no checkpoint on errors",Object.entries(api).filter(([k])=>k!=="ok").every(([,v])=>v.checkpoint===null&&v.items.length===0),true);
 check("event unique",events.accepted.length,2);check("event version order",events.accepted.map(r=>r.version),[1,2]);check("exact delivery repeat",events.duplicates,["E2"]);check("conflict flagged",events.conflicts.length,1);check("conflict version excluded",events.conflictSurvivors,["E1"]);check("as known limit",events.original,10000000);check("restated limit",events.restated,12000000);check("early effective date",events.early,10000000);check("before coverage",events.beforeCoverage,null);check("late event retained",events.lateCount,1);check("late event window",events.windows.find(r=>r.late).windowStart,5);
 check("PM raw",pm.raw,pmPrior.raw);check("PM clean",pm.accepted,pmPrior.clean);check("PM duplicates",pm.duplicates,pmPrior.duplicates);check("PM quarantine",pm.quarantine,pmPrior.quarantine);check("PM zero conflicts",pm.conflicts,0);check("PM exact rows",pm.exactClean,true);check("PM cases",pm.cases,pmPrior.cases);check("PM edges",pm.edges,pmPrior.dfgEdges);check("PM transitions",pm.transitions,pmPrior.transitions);check("PM critical precedences",pm.critical,pmPrior.critical);check("PM conservation",pm.accepted+pm.duplicates+pm.quarantine+pm.conflicts,pm.raw);
 check("recon net",rec.initial.net,0);check("recon gross",rec.initial.gross,2020000);check("recon exceptions",rec.initial.exceptions,4);check("recon gate fail",rec.initial.status,"BLOCKED_RECON");check("recon source total",rec.initial.bankTotal,7069600);check("recon opening + net movements",20000000+rec.initial.bankTotal,27069600);check("recon resolved",rec.resolved.status,"PASS");check("recon resolved gross",rec.resolved.gross,0);check("missing source N/D",rec.missing.net,null);check("missing source blocked",rec.missing.status,"BLOCKED_INCOMPLETE");check("duplicate source blocked",rec.dup.status,"BLOCKED_KEY");
 check("required fields",dq[0].d,15);check("valid fields",dq[0].n,12);check("completeness",dq[0].value,80);check("duplicates rate",dq[1].value,3/1135*100);check("quarantine rate",dq[2].value,2/1135*100);check("referential ratio",dq[3].value,80);check("freshness p95",dq[4].value,4.8);check("logical run success",dq[5].value,50);check("attempt count not denominator",sum(schedule.map(r=>r.attempts.length)),4);check("recon KPI not gross",dq[6].value,0);check("control evidence coverage",dq[7].value,200/3);check("null empty ratio",pct(0,0),null);check("null empty quantile",p95([]),null);
 check("catalog 184",ids.length,184);check("unique KPI IDs",new Set(ids).size,184);check("BI identity order",bi.rows.map(r=>r.id),ids);check("data map order",map.rows.map(r=>r.id),ids);check("SQL map order",sqlmap.rows.map(r=>r.id),ids);check("families count",model.families.length,21);check("all KPI primary families valid",map.rows.every(r=>model.families.some(f=>f.id===r.primaryFamily)),true);check("all DQ metrics in catalog",dq.every(d=>cat.metrics.some(m=>m.id===d.id&&m.unit===d.unit)),true);check("BPMN mapped nodes",bpmnCounts,{"FOI-BPMN-001":29,"FOI-BPMN-002":34,"FOI-BPMN-003":27,"FOI-BPMN-004":19});check("prior SQL QA",priorSQL.passed,42);
 return {evidence:"D6 inputs / D5 calculations; deterministic JS isolated, no actual API/broker/orchestrator/PostgreSQL",manifest,origin:{counts:dirty.counts,corrected:fixed.counts,firstGate,nextGate,history,pl,aggregateLineage},api,events,pm,rec,dq,dqInputs:{fields,checksField,refChecks,fresh,schedule,controls},bpmnCounts,tests,raw,cleanOrigin,audit:dirty.audit,lineage};
}
const names=["lab/events_raw.csv","lab/events_clean.csv","lab/RESULTS.json","bi-lab/RESULTS.json","sql-lab/QA-SUMMARY.json","kpi-catalog/KPI-MASTER.json","bi-lab/KPI-CROSSWALK.json","data-model-lab/MODEL.json","data-model-lab/KPI-DATA-MAP.json","sql-lab/KPI-SQL-COVERAGE.json","data-model-lab/BPMN-DATA-MAP.csv"];
const inputs=Object.fromEntries(names.map(p=>[p,fs.readFileSync(path.join(here,'..',p),'utf8')]));
const result=run(inputs);
console.log(JSON.stringify(result,null,2));
if(result.tests.some(t=>!t.pass))process.exitCode=1;
