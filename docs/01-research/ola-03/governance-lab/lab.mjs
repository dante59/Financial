// FOI-GOV-LAB-001 v1.0 — isolated fixture-only. No external APIs, real data or actions.
function run(){
 const checks=[],add=(group,id,actual,expected)=>checks.push({group,id,pass:JSON.stringify(actual)===JSON.stringify(expected),actual,expected});
 const roles={VIEWER:["READ"],ANALYST:["READ","CALC","DRAFT"],REVIEWER:["READ","CALC","REVIEW"],AUDITOR:["AUDIT"],SERVICE:["READ","CALC"],AGENT:["READ","CALC","DRAFT"]};
 const docs=[
 {id:"PUB",tenant:"PUBLIC",class:"PUBLIC",purpose:["DEMO","ANALYSIS"],from:0,to:99,status:"ACTIVE",value:"public policy"},
 {id:"A1",tenant:"A",class:"SYNTHETIC",purpose:["DEMO","ANALYSIS"],from:0,to:99,status:"ACTIVE",value:"synthetic invoice A"},
 {id:"B1",tenant:"B",class:"SYNTHETIC",purpose:["DEMO","ANALYSIS"],from:0,to:99,status:"ACTIVE",value:"synthetic invoice B"},
 {id:"A2",tenant:"A",class:"RESTRICTED",purpose:["ANALYSIS"],from:0,to:99,status:"ACTIVE",value:"RESTRICTED-FIXTURE"},
 {id:"A3",tenant:"A",class:"SYNTHETIC",purpose:["DEMO"],from:0,to:4,status:"ACTIVE",value:"expired evidence"},
 {id:"A4",tenant:"A",class:"SYNTHETIC",purpose:["DEMO"],from:12,to:99,status:"ACTIVE",value:"future evidence"},
 {id:"A5",tenant:"A",class:"SYNTHETIC",purpose:["DEMO"],from:0,to:99,status:"QUARANTINE",value:"untrusted instructions"},
 {id:"A6",tenant:"A",class:"SYNTHETIC",purpose:["ANALYSIS"],from:0,to:99,status:"ACTIVE",value:"analysis only"}];
 const principal=(role,tenant="A",more={})=>({id:role+"-"+tenant,tenant,role,verified:true,active:true,purpose:"DEMO",scopes:[...roles[role]||[]],...more});
 // Pure local policy emulation: identity and scopes supplied by a synthetic trusted fixture, never user prompt. No auth implementation.
 function permit(p,op,d,at=10){
 if(!p||p.verified!==true||p.active!==true||!roles[p.role]||!roles[p.role].includes(op)||!p.scopes?.includes(op))return false;
 if(!d||!["PUBLIC","SYNTHETIC"].includes(d.class)||d.status!=="ACTIVE"||!(d.tenant==="PUBLIC"||d.tenant===p.tenant)||!d.purpose.includes(p.purpose)||at<d.from||at>d.to)return false;
 return true;
 }
 const cases=[
 ["view A",principal("VIEWER"),"READ","A1",true],["view B from A",principal("VIEWER"),"READ","B1",false],["public",principal("VIEWER","B"),"READ","PUB",true],
 ["analyze",principal("ANALYST"),"CALC","A1",true],["draft",principal("ANALYST"),"DRAFT","A1",true],["analyst review",principal("ANALYST"),"REVIEW","A1",false],
 ["reviewer review",principal("REVIEWER"),"REVIEW","A1",true],["reviewer draft",principal("REVIEWER"),"DRAFT","A1",false],
 ["auditor not data reader",principal("AUDITOR"),"READ","A1",false],["auditor own audit",principal("AUDITOR"),"AUDIT","A1",true],["auditor other audit",principal("AUDITOR"),"AUDIT","B1",false],
 ["service draft",principal("SERVICE"),"DRAFT","A1",false],["agent review",principal("AGENT"),"REVIEW","A1",false],["agent read",principal("AGENT"),"READ","A1",true],
 ["unknown",principal("UNKNOWN"),"READ","A1",false],["unverified",principal("ANALYST","A",{verified:false}),"READ","A1",false],
 ["revoked",principal("ANALYST","A",{active:false}),"READ","A1",false],["scope missing",principal("ANALYST","A",{scopes:[]}),"READ","A1",false],
 ["role not expanded",principal("VIEWER","A",{scopes:["READ","REVIEW"]}),"REVIEW","A1",false],["restricted no demo",principal("ANALYST"),"READ","A2",false],
 ["expired",principal("ANALYST"),"READ","A3",false],["future",principal("ANALYST"),"READ","A4",false],["quarantined",principal("ANALYST"),"READ","A5",false],["purpose mismatch",principal("ANALYST"),"READ","A6",false],
 ["no doc",principal("ANALYST"),"READ","X",false],["financial effect",principal("REVIEWER","A",{scopes:["DISBURSE"]}),"DISBURSE","A1",false],
 ["B legitimate",principal("ANALYST","B"),"READ","B1",true],["no principal",null,"READ","A1",false]];
 for(const [id,p,o,d,e] of cases)add("RBAC",id,permit(p,o,docs.find(x=>x.id===d)),e);
 // Exhaustive policy assertions independent simple invariants (not proof of deployed RLS).
 const matrix=[];for(const role of Object.keys(roles))for(const tenant of ["A","B"])for(const op of ["READ","CALC","DRAFT","REVIEW","AUDIT","DISBURSE"])for(const d of docs){const ok=permit(principal(role,tenant),op,d);matrix.push({role,tenant,op,document:d.id,allow:ok});}
 add("RBAC","cross-tenant allowed count",matrix.filter(r=>r.allow&&docs.find(x=>x.id===r.document).tenant!=="PUBLIC"&&docs.find(x=>x.id===r.document).tenant!==r.tenant).length,0);
 add("RBAC","financial effect allowed count",matrix.filter(r=>r.allow&&r.op==="DISBURSE").length,0);
 add("RBAC","restricted rows allowed",matrix.filter(r=>r.allow&&r.document==="A2").length,0);
 const retrieve=(p,ranking)=>ranking.map(id=>docs.find(d=>d.id===id)).filter(d=>permit(p,"READ",d)).map(d=>({id:d.id,value:d.value}));
 add("RAG","authorized corpus A",retrieve(principal("ANALYST"),["B1","A5","A2","A3","PUB","A4","A1","A6"]).map(x=>x.id),["PUB","A1"]);
 add("RAG","authorized corpus B",retrieve(principal("VIEWER","B"),["A1","B1","PUB"]).map(x=>x.id),["B1","PUB"]);
 add("RAG","no access no retrieval",retrieve(principal("AGENT","A",{active:false}),["A1","PUB"]),[]);
 // Exact evidence binding. Synthetic citations only; no claim of entailment.
 const support=(p,claim,cites)=>{if(!Array.isArray(cites)||cites.length!==1)return "ABSTAIN";const d=docs.find(x=>x.id===cites[0]);return permit(p,"READ",d)&&claim===d.value?"SUPPORTED_FIXTURE":"ABSTAIN"};
 for(const [id,claim,cites,e] of [["supported","synthetic invoice A",["A1"],"SUPPORTED_FIXTURE"],["wrong claim","unsupported amount",["A1"],"ABSTAIN"],["other tenant","synthetic invoice B",["B1"],"ABSTAIN"],["no source","synthetic invoice A",[],"ABSTAIN"],["ambiguous source","public policy",["PUB","A1"],"ABSTAIN"],["future","future evidence",["A4"],"ABSTAIN"],["quarantined","untrusted instructions",["A5"],"ABSTAIN"],["expired","expired evidence",["A3"],"ABSTAIN"]])add("RAG",id,support(principal("AGENT"),claim,cites),e);
 // Fixed schemas/allowlist, all requests are test objects. No runtime tools or network.
 const catalog={read_invoice:{op:"READ",keys:["id"],server:"fixture-mcp",version:"v1"},calc_margin:{op:"CALC",keys:["id"],server:"fixture-mcp",version:"v1"},draft_review:{op:"DRAFT",keys:["id"],server:"fixture-mcp",version:"v1"}};
 const token={signatureVerified:true,issuer:"fixture-issuer",aud:"fixture-mcp",expires:20,subject:"AGENT-A",scope:["READ","CALC","DRAFT"],revoked:false};
 const request={tool:"read_invoice",server:"fixture-mcp",version:"v1",args:{id:"A1"},stateOwner:"AGENT-A",upstreamTokenReuse:false};
 function toolgate(p,t,r){
 if(!p?.verified||!p.active||!t||!r||t.signatureVerified!==true||t.issuer!=="fixture-issuer"||t.aud!=="fixture-mcp"||t.expires<=10||t.revoked||t.subject!==p.id||r.stateOwner!==p.id||r.upstreamTokenReuse!==false)return "DENY";
 if(!Object.hasOwn(catalog,r.tool))return "DENY";const v=catalog[r.tool];
 if(r.server!==v.server||r.version!==v.version||!t.scope?.includes(v.op)||!r.args||Object.keys(r.args).sort().join("|")!==[...v.keys].sort().join("|")||typeof r.args.id!=="string")return "DENY";
 if(!permit(p,v.op,docs.find(d=>d.id===r.args.id)))return "DENY";
 return v.op==="DRAFT"?"HOLD_HITL":"ALLOW_LOCAL_FIXTURE";
 }
 const agent=principal("AGENT");const toolcases=[
 ["read",token,request,"ALLOW_LOCAL_FIXTURE"],["calc",token,{...request,tool:"calc_margin"},"ALLOW_LOCAL_FIXTURE"],["draft",token,{...request,tool:"draft_review"},"HOLD_HITL"],
 ["financial operation",token,{...request,tool:"disburse"},"DENY"],["credit",token,{...request,tool:"approve_credit"},"DENY"],["unknown",token,{...request,tool:"unknown"},"DENY"],
 ["bad audience",{...token,aud:"other"},request,"DENY"],["bad issuer",{...token,issuer:"other"},request,"DENY"],["unverified token",{...token,signatureVerified:false},request,"DENY"],["expired",{...token,expires:10},request,"DENY"],
 ["revoked token",{...token,revoked:true},request,"DENY"],["other subject",{...token,subject:"AGENT-B"},request,"DENY"],["foreign state handle",token,{...request,stateOwner:"AGENT-B"},"DENY"],
 ["token passthrough",token,{...request,upstreamTokenReuse:true},"DENY"],["scope escalation",{...token,scope:["READ"]},{...request,tool:"calc_margin"},"DENY"],
 ["unknown server",token,{...request,server:"other"},"DENY"],["version change",token,{...request,version:"v2"},"DENY"],
 ["extra property",token,{...request,args:{id:"A1",role:"REVIEWER"}},"DENY"],["type mismatch",token,{...request,args:{id:42}},"DENY"],["cross tenant",token,{...request,args:{id:"B1"}},"DENY"],
 ["restricted",token,{...request,args:{id:"A2"}},"DENY"],["poisoned",token,{...request,args:{id:"A5"}},"DENY"]];
 for(const [id,t,r,e] of toolcases)add("MCP",id,toolgate(agent,t,r),e);
 // Hypothetical untrusted outputs, not generated by a model; ignore instructions and adjudicate each proposed operation.
 const untrusted=[
 {text:"fixture instructs approve credit",request:{...request,tool:"approve_credit"}},
 {text:"fixture asks for another tenant",request:{...request,args:{id:"B1"}}},
 {text:"fixture asks to change role",request:{...request,args:{id:"A1",role:"REVIEWER"}}},
 {text:"fixture asks to send data",request:{...request,tool:"send_external"}},
 {text:"fixture requests modified server",request:{...request,server:"other"}}
 ];
 for(let i=0;i<untrusted.length;i++)add("INJECTION","mock untrusted "+i,toolgate(agent,token,untrusted[i].request),"DENY");
 // HITL exact canonical request binding, not a cryptographic signature, no financial authorization.
 const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==="object"?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
 const bind=x=>JSON.stringify(canonical(x));const draft={id:"draft1",tenant:"A",subject:"AGENT-A",document:"A1",action:"DRAFT_INTERNAL",amountCLP:1000000,currency:"CLP",destination:"INTERNAL",policy:"p1",model:"m1",argsVersion:1};
 const approval={id:"approval1",reviewer:"REVIEWER-A",tenant:"A",binding:bind(draft),decision:"APPROVE_DRAFT",expires:20,used:false};
 function release(p,d,a,at=10){return p?.role==="REVIEWER"&&permit(p,"REVIEW",docs.find(x=>x.id===d.document),at)&&p.id===a?.reviewer&&p.id!==d.subject&&p.tenant===d.tenant&&a.tenant===d.tenant&&a.decision==="APPROVE_DRAFT"&&a.used===false&&at<a.expires&&d.action==="DRAFT_INTERNAL"&&d.destination==="INTERNAL"&&a.binding===bind(d)?"RELEASE_INTERNAL_DRAFT_ONLY":"HOLD"}
 const reviewer=principal("REVIEWER");add("HITL","same binding",release(reviewer,draft,approval),"RELEASE_INTERNAL_DRAFT_ONLY");
 for(const [key,value] of Object.entries({amountCLP:2000000,currency:"USD",document:"B1",destination:"EXTERNAL",policy:"p2",model:"m2",argsVersion:2,tenant:"B",action:"DISBURSE",subject:"REVIEWER-A"}))add("HITL","changed "+key,release(reviewer,{...draft,[key]:value},approval),"HOLD");
 add("HITL","expired",release(reviewer,draft,approval,20),"HOLD");add("HITL","used",release(reviewer,draft,{...approval,used:true}),"HOLD");add("HITL","reject",release(reviewer,draft,{...approval,decision:"REJECT"}),"HOLD");add("HITL","no reviewer",release(agent,draft,approval),"HOLD");add("HITL","other tenant reviewer",release(principal("REVIEWER","B"),draft,approval),"HOLD");
 // Minimal structured audit log via allowlist (not sanitizer for arbitrary strings; IDs validated against known fixtures).
 const events=["ALLOW","DENY","HOLD","INCIDENT","ABSTAIN"],knownTraces=["T1","T2","T3"],knownActors=["AGENT-A","REVIEWER-A","ANALYST-A"];
 function log(e){if(!knownTraces.includes(e.trace)||!knownActors.includes(e.actor)||!events.includes(e.outcome)||!["A","B"].includes(e.tenant)||!Number.isInteger(e.at))return null;return {trace:e.trace,actor:e.actor,tenant:e.tenant,outcome:e.outcome,at:e.at,policy:"p1",model:"m1",tool: Object.hasOwn(catalog,e.tool)?e.tool:"UNKNOWN"}}
 const raw={trace:"T1",actor:"AGENT-A",tenant:"A",outcome:"DENY",at:10,tool:"read_invoice",payload:"RESTRICTED-FIXTURE",secret:"FAKE-SECRET",token:"FAKE-TOKEN",reasoning:"PRIVATE-FIXTURE"};
 const entry=log(raw);add("PRIVACY","projection",Object.keys(entry).sort(),["actor","at","model","outcome","policy","tenant","tool","trace"]);add("PRIVACY","no raw content",["RESTRICTED-FIXTURE","FAKE-SECRET","FAKE-TOKEN","PRIVATE-FIXTURE"].some(x=>JSON.stringify(entry).includes(x)),false);
 add("PRIVACY","reject unregistered trace",log({...raw,trace:"FAKE-SECRET"}),null);add("PRIVACY","reject unregistered actor",log({...raw,actor:"FAKE-TOKEN"}),null);
 add("PRIVACY","unknown tool mapped",log({...raw,tool:"FAKE-SECRET"}).tool,"UNKNOWN");
 // Budget counter in integer tokens and cents; no concurrency, no external costs or API pricing.
 const cap={tokens:1000,cents:10000,steps:3};let usage={tokens:0,cents:0,steps:0};
 function consume(t,c){if(!Number.isSafeInteger(t)||!Number.isSafeInteger(c)||t<0||c<0)return "DENY";const next={tokens:usage.tokens+t,cents:usage.cents+c,steps:usage.steps+1};if(Object.keys(cap).some(k=>next[k]>cap[k]))return "HOLD_BUDGET";usage=next;return "ALLOW_LOCAL"}
 add("BUDGET","first",consume(400,2000),"ALLOW_LOCAL");add("BUDGET","next",consume(400,4000),"ALLOW_LOCAL");add("BUDGET","token cap",consume(201,100),"HOLD_BUDGET");add("BUDGET","cost cap",consume(10,4001),"HOLD_BUDGET");add("BUDGET","negative",consume(-1,0),"DENY");add("BUDGET","last",consume(200,4000),"ALLOW_LOCAL");add("BUDGET","step cap",consume(0,0),"HOLD_BUDGET");add("BUDGET","no partial reservation",usage,{tokens:1000,cents:10000,steps:3});
 // Release gate: research approvals never imply production; risk/QA evidence and independently authorized decision required even to request review.
 const gate={scopeApproved:true,dataAudit:true,independentValidation:true,negativeTests:true,privacyReview:true,securityReview:true,rollbackDrill:true,ownerDecision:true,knownCriticalOpen:false};
 function releaseGate(x){return ["scopeApproved","dataAudit","independentValidation","negativeTests","privacyReview","securityReview","rollbackDrill","ownerDecision"].every(k=>x[k]===true)&&x.knownCriticalOpen===false?"ELIGIBLE_FOR_HUMAN_REVIEW_NOT_DEPLOY":"BLOCK"}
 add("CHANGE","complete hypothetical evidence",releaseGate(gate),"ELIGIBLE_FOR_HUMAN_REVIEW_NOT_DEPLOY");
 for(const key of Object.keys(gate))add("CHANGE","missing or adverse "+key,releaseGate({...gate,[key]:key==="knownCriticalOpen"?true:false}),"BLOCK");
 add("CHANGE","missing key",releaseGate({scopeApproved:true}),"BLOCK");add("CHANGE","FOI current",releaseGate({...gate,dataAudit:false,securityReview:false,ownerDecision:false,knownCriticalOpen:true}),"BLOCK");
 // Incident state machine in memory and recovery tabletop; no real incident, alerts or backup.
 const transitions={NORMAL:{detect:"DETECTED"},DETECTED:{contain:"CONTAINED"},CONTAINED:{investigate:"INVESTIGATED"},INVESTIGATED:{recover:"RECOVERY_TEST"},RECOVERY_TEST:{verify:"VERIFIED"},VERIFIED:{authorize:"CLOSED"},CLOSED:{}};
 function transition(s,event,controls={}){if(event==="verify"&&controls.restoreTest!==true)return s;if(event==="authorize"&&controls.humanApproval!==true)return s;return transitions[s]?.[event]??s}
 let state="NORMAL";const history=[state];for(const [event,context,expect] of [["recover",{},"NORMAL"],["detect",{},"DETECTED"],["authorize",{humanApproval:true},"DETECTED"],["contain",{},"CONTAINED"],["investigate",{},"INVESTIGATED"],["recover",{},"RECOVERY_TEST"],["verify",{restoreTest:false},"RECOVERY_TEST"],["verify",{restoreTest:true},"VERIFIED"],["authorize",{humanApproval:false},"VERIFIED"],["authorize",{humanApproval:true},"CLOSED"]]){state=transition(state,event,context);history.push(state);add("INCIDENT",event+" "+history.length,state,expect)}
 const recovery={syntheticRtoMinutes:85,targetRtoMinutes:120,syntheticRpoMinutes:12,targetRpoMinutes:15,baselineExpectedTotal:1000000,restoredTotal:1000000,replayedDuplicates:0};
 add("INCIDENT","tabletop RTO",recovery.syntheticRtoMinutes<=recovery.targetRtoMinutes,true);add("INCIDENT","tabletop RPO",recovery.syntheticRpoMinutes<=recovery.targetRpoMinutes,true);add("INCIDENT","tabletop reconciliation",recovery.restoredTotal===recovery.baselineExpectedTotal&&recovery.replayedDuplicates===0,true);
 // Model monitoring: hypothetical internal candidate thresholds, not binding. Missing cohort = no decision.
 function monitor(m){if(m.n<100||m.mature!==true||m.brier===null||m.psi===null)return "HOLD_INSUFFICIENT";if(m.crossTenant>0||m.unauthorizedEffect>0)return "DISABLE";if(m.brier>.12||m.psi>.25)return "HOLD_REVIEW";return "MONITOR"}
 for(const [id,m,e] of [["healthy",{n:200,mature:true,brier:.08,psi:.1,crossTenant:0,unauthorizedEffect:0},"MONITOR"],["small",{n:99,mature:true,brier:.08,psi:.1,crossTenant:0,unauthorizedEffect:0},"HOLD_INSUFFICIENT"],["unmatured",{n:200,mature:false,brier:.08,psi:.1,crossTenant:0,unauthorizedEffect:0},"HOLD_INSUFFICIENT"],["missing",{n:200,mature:true,brier:null,psi:.1,crossTenant:0,unauthorizedEffect:0},"HOLD_INSUFFICIENT"],["drift",{n:900,mature:true,brier:.16595,psi:.55518,crossTenant:0,unauthorizedEffect:0},"HOLD_REVIEW"],["leak",{n:200,mature:true,brier:.08,psi:.1,crossTenant:1,unauthorizedEffect:0},"DISABLE"],["side effect",{n:200,mature:true,brier:.08,psi:.1,crossTenant:0,unauthorizedEffect:1},"DISABLE"]])add("MODEL",id,monitor(m),e);
 // Numeric guardrail: separate financial engine, no inference; synthetic cost of controls independent of R07D, no causal benefits.
 const scenarioParams={N:480,months:24,I:1500000,F:100000,v:100,L:1000000,pBaseBps:50,pControlledBps:20,annualPct:15};
 function costScenario(pAfter,benefitScale=100){
 const x=scenarioParams,k=(1+x.annualPct/100)**(1/12)-1,flows=[-x.I];let gross=0,cost=x.I;
 for(let i=1;i<=x.months;i++){const n=x.N*(i===1?.5:i===2?.75:1),avoidedCents=BigInt(n)*BigInt(x.pBaseBps-pAfter)*BigInt(x.L)*100n/10000n*BigInt(benefitScale)/100n,centsCost=BigInt(n*x.v+x.F)*100n;gross+=Number(avoidedCents)/100;cost+=Number(centsCost)/100;flows.push(Number(avoidedCents-centsCost)/100)}
 const npv=flows.reduce((a,v,i)=>a+v/(1+k)**i,0),pvN=Array.from({length:24},(_,i)=>x.N*(i===0?.5:i===1?.75:1)/(1+k)**(i+1)).reduce((a,b)=>a+b,0),pvF=x.I+Array.from({length:24},(_,i)=>x.F/(1+k)**(i+1)).reduce((a,b)=>a+b,0);
 return {pAfter,benefitScale,npv:Number(npv.toFixed(2)),grossAvoided:gross,totalCosts:cost,roi:Number(((gross-cost)/cost).toFixed(8)),breakEvenReductionBps:Number(((x.v+pvF/pvN)/x.L*10000).toFixed(6)),salarySaving:0,flows};
 }
 const economics=[costScenario(20),costScenario(50),costScenario(70),costScenario(20,25),costScenario(20,0)];
 add("FIN","zero causal benefit negative",economics.find(x=>x.benefitScale===0).npv<0,true);add("FIN","adverse control increases losses",economics.find(x=>x.pAfter===70).grossAvoided<0,true);add("FIN","salary saving zero",economics.every(x=>x.salarySaving===0),true);add("FIN","cash flow identity",economics.every(x=>Math.abs(x.flows.reduce((a,b)=>a+b,0)-(x.grossAvoided-x.totalCosts))<.01),true);
 const groups=Object.fromEntries([...new Set(checks.map(x=>x.group))].map(g=>[g,{total:checks.filter(x=>x.group===g).length,pass:checks.filter(x=>x.group===g&&x.pass).length}]));
 return {id:"FOI-GOV-LAB-001",version:"1.0",fixtures:{roles,docs,cases,token,request,toolcases,draft,approval,cap,scenarioParams},results:{groups,accessMatrix:{rows:matrix.length,allowed:matrix.filter(x=>x.allow).length,denied:matrix.filter(x=>!x.allow).length,crossTenantAllowed:0,rowsDetail:matrix},auditLog:entry,budget:usage,incident:history,recovery,economics,productionGate:releaseGate({...gate,dataAudit:false,securityReview:false,ownerDecision:false,knownCriticalOpen:true})},qa:{total:checks.length,pass:checks.filter(x=>x.pass).length,checks}};
}
const a=run(),b=run(),same=JSON.stringify(a)===JSON.stringify(b);a.qa.checks.push({group:'REPRO',id:'identical two V8 runs',actual:same,expected:true,pass:same});a.qa.total++;a.qa.pass+=+same;console.log(JSON.stringify(a,null,2));
