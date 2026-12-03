// FOI-REG-LAB-001 V1.0, synthetic policy fixtures, no external calls or authority.
function run(){
 const QA=[],check=(g,id,a,e)=>QA.push({group:g,id,actual:a,expected:e,pass:JSON.stringify(a)===JSON.stringify(e)});
 const date=s=>{if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;let d=Date.parse(s+"T00:00:00Z");return Number.isFinite(d)&&new Date(d).toISOString().slice(0,10)===s?d/86400000:null};
 const iso=d=>new Date(d*86400000).toISOString().slice(0,10);
 const days=(s,n)=>date(s)===null?null:iso(date(s)+n);
 // An explicitly supplied, complete synthetic holiday calendar is required; no official holiday calculation.
 function nextBusiness(s,calendar){let d=date(s);if(d===null||calendar?.verifiedFixture!==true||!Array.isArray(calendar.holidays)||calendar.from>s||calendar.to<s)return null;for(let i=1;i<=14;i++){let k=iso(d+i);if(k>calendar.to)return null;let w=new Date((d+i)*86400000).getUTCDay();if(w!==0&&w!==6&&!calendar.holidays.includes(k))return k}return null}
 const calendar={verifiedFixture:true,from:"2026-11-01",to:"2027-01-31",holidays:["2026-12-08","2026-12-25","2027-01-01"]};
 for(const [s,n,e] of [["2026-11-01",8,"2026-11-09"],["2026-11-01",30,"2026-12-01"],["2026-12-01",30,"2026-12-31"],["2024-02-27",8,"2024-03-06"],["2026-02-30",8,null],["2026-13-01",30,null],["bad",30,null]])check("CL_DATES",s+"/"+n,days(s,n),e);
 for(const [s,c,e] of [["2026-12-03",calendar,"2026-12-04"],["2026-12-04",calendar,"2026-12-07"],["2026-12-07",calendar,"2026-12-09"],["2026-12-24",calendar,"2026-12-28"],["2026-12-31",calendar,"2027-01-04"],["2026-12-04",null,null],["2027-01-31",calendar,null]])check("CL_DATES","business "+s+"/"+(c?"calendar":"missing"),nextBusiness(s,c),e);
 // Conservative FOI flags. Not a legal adjudicator; exception eligibility and official evidence never inferred.
 const inv={country:"CL",received:"2026-11-01",asOf:"2026-11-10",sourceVerified:true,eventsComplete:true,validDte:true,reclaimed:null,accepted:null,deliveryReceipt:false,published:false,registryStatus:"UNASSIGNED",registryDate:null,holderMatches:false,conflict:false,duplicate:false,tenantOk:true};
 function invoice(x){
  const r=date(x.received),cut=date(x.asOf);
  if(x.country!=="CL"||r===null||cut===null||cut<r||x.sourceVerified!==true||x.eventsComplete!==true||x.validDte!==true||x.tenantOk!==true)return "HOLD_EVIDENCE";
  if(x.conflict||x.duplicate)return "HOLD_CONFLICT";
  const recl=x.reclaimed===null?null:date(x.reclaimed),acc=x.accepted===null?null:date(x.accepted);
  if(x.reclaimed!==null&&(recl===null||recl<r||recl>cut)||x.accepted!==null&&(acc===null||acc<r||acc>cut))return "HOLD_EVENT_TIME";
  if(recl!==null)return "HOLD_RECLAMATION_REVIEW"; // even late complaint needs human assessment; no finding on legal effect
  if(x.registryStatus==="REGISTERED"){
   let d=date(x.registryDate);if(d===null||d<r||d>cut||x.holderMatches!==true)return "HOLD_REGISTRY_EVIDENCE";
  }else if(x.registryStatus!=="UNASSIGNED"||x.registryDate!==null||x.holderMatches===true)return "HOLD_REGISTRY_EVIDENCE";
  if(!(acc!==null&&acc-r<=8)&&cut-r<=8)return "HOLD_WINDOW_OR_REVIEW";
  // Express acceptance alone does not resolve separate delivery and other legal requirements.
  if(cut-r<=8&&x.deliveryReceipt!==true)return "HOLD_DELIVERY_REVIEW";
  return x.registryStatus==="REGISTERED"?"REGISTERED_EVIDENCE_REVIEW_ONLY":"CANDIDATE_DOCUMENT_REVIEW_ONLY";
 }
 const ic=[
 ["normal silence after window",{},"CANDIDATE_DOCUMENT_REVIEW_ONLY"],
 ["publication alone",{published:true},"CANDIDATE_DOCUMENT_REVIEW_ONLY"],
 ["registered",{registryStatus:"REGISTERED",registryDate:"2026-11-09",holderMatches:true},"REGISTERED_EVIDENCE_REVIEW_ONLY"],
 ["day eight",{asOf:"2026-11-09"},"HOLD_WINDOW_OR_REVIEW"],
 ["day seven",{asOf:"2026-11-08"},"HOLD_WINDOW_OR_REVIEW"],
 ["express receipt",{asOf:"2026-11-04",accepted:"2026-11-03",deliveryReceipt:true},"CANDIDATE_DOCUMENT_REVIEW_ONLY"],
 ["express lacks delivery",{asOf:"2026-11-04",accepted:"2026-11-03"},"HOLD_DELIVERY_REVIEW"],
 ["reclaim day8",{reclaimed:"2026-11-09"},"HOLD_RECLAMATION_REVIEW"],
 ["late complaint",{reclaimed:"2026-11-10"},"HOLD_RECLAMATION_REVIEW"],
 ["future complaint",{reclaimed:"2026-11-11"},"HOLD_EVENT_TIME"],
 ["future acceptance",{accepted:"2026-11-12"},"HOLD_EVENT_TIME"],
 ["bad date",{received:"2026-02-30"},"HOLD_EVIDENCE"],
 ["missing receipt",{received:null},"HOLD_EVIDENCE"],
 ["missing event completeness",{eventsComplete:false},"HOLD_EVIDENCE"],
 ["unknown authority",{sourceVerified:false},"HOLD_EVIDENCE"],
 ["invalid DTE",{validDte:false},"HOLD_EVIDENCE"],
 ["duplicate",{duplicate:true},"HOLD_CONFLICT"],
 ["conflict",{conflict:true},"HOLD_CONFLICT"],
 ["wrong tenant",{tenantOk:false},"HOLD_EVIDENCE"],
 ["wrong holder",{registryStatus:"REGISTERED",registryDate:"2026-11-09",holderMatches:false},"HOLD_REGISTRY_EVIDENCE"],
 ["future registry",{registryStatus:"REGISTERED",registryDate:"2026-11-11",holderMatches:true},"HOLD_REGISTRY_EVIDENCE"],
 ["missing registry",{registryStatus:"REGISTERED",holderMatches:true},"HOLD_REGISTRY_EVIDENCE"],
 ["unknown registry",{registryStatus:"UNKNOWN"},"HOLD_REGISTRY_EVIDENCE"],
 ["contradictory registry",{registryDate:"2026-11-09"},"HOLD_REGISTRY_EVIDENCE"],
 ["foreign country",{country:"MX"},"HOLD_EVIDENCE"],
 ];
 for(const [id,patch,e] of ic)check("CL_INVOICE",id,invoice({...inv,...patch}),e);
 // No exceptional term computed solely from a Boolean. Shorter explicit term honored only in reviewed fixture.
 const term={country:"CL",received:"2026-11-01",daysRequested:null,publicBuyer:false,exceptionReview:false,exceptionEvidence:false,reviewedShortTerm:false};
 function due(t){if(t.country!=="CL"||date(t.received)===null)return {status:"HOLD_EVIDENCE",due:null};
 if(t.publicBuyer!==false)return {status:"HOLD_PUBLIC_REGIME_REVIEW",due:null};
 if(t.daysRequested===null||t.daysRequested===30)return{status:"DEFAULT_30_DAY_CANDIDATE",due:days(t.received,30)};
 if(!Number.isInteger(t.daysRequested)||t.daysRequested<0)return{status:"HOLD_TERM",due:null};
 if(t.daysRequested>30)return{status:t.exceptionReview===true&&t.exceptionEvidence===true?"EXCEPTION_HUMAN_REVIEW_ONLY":"HOLD_EXCEPTION",due:null};
 return t.reviewedShortTerm===true?{status:"SHORT_TERM_REVIEWED_FIXTURE",due:days(t.received,t.daysRequested)}:{status:"HOLD_SHORT_TERM",due:null}}
 const tc=[
 ["default",{}, {status:"DEFAULT_30_DAY_CANDIDATE",due:"2026-12-01"}],
 ["explicit30",{daysRequested:30},{status:"DEFAULT_30_DAY_CANDIDATE",due:"2026-12-01"}],
 ["short",{daysRequested:15,reviewedShortTerm:true},{status:"SHORT_TERM_REVIEWED_FIXTURE",due:"2026-11-16"}],
 ["short unreviewed",{daysRequested:15},{status:"HOLD_SHORT_TERM",due:null}],
 ["long",{daysRequested:60},{status:"HOLD_EXCEPTION",due:null}],
 ["long docs",{daysRequested:60,exceptionReview:true,exceptionEvidence:true},{status:"EXCEPTION_HUMAN_REVIEW_ONLY",due:null}],
 ["long incomplete",{daysRequested:60,exceptionReview:true},{status:"HOLD_EXCEPTION",due:null}],
 ["public",{publicBuyer:true},{status:"HOLD_PUBLIC_REGIME_REVIEW",due:null}],
 ["public unknown",{publicBuyer:null},{status:"HOLD_PUBLIC_REGIME_REVIEW",due:null}],
 ["negative",{daysRequested:-1},{status:"HOLD_TERM",due:null}],
 ["bad receipt",{received:"2026-02-29"},{status:"HOLD_EVIDENCE",due:null}],
 ["not Chile",{country:"BR"},{status:"HOLD_EVIDENCE",due:null}]];
 for(const [id,p,e] of tc)check("CL_TERM",id,due({...term,...p}),e);
 // Distinct documentary evidence roles. No local process flag authorizes registration, payment, financing or lawsuit.
 const mx={country:"MX",contract:true,existence:true,recourse:"WITHOUT",cfdiVerified:true,rug:false,notice:false,mandate:false,authorityVerified:true,tenantOk:true};
 function mxReview(x){if(x.country!=="MX"||x.authorityVerified!==true||x.tenantOk!==true||x.contract!==true||x.existence!==true||!["WITH","WITHOUT"].includes(x.recourse))return"HOLD_EVIDENCE";
 if(x.rug!==true)return"HOLD_RUG_THIRD_PARTY_EFFECT_REVIEW";
 if(x.notice!==true&&x.mandate!==true)return"HOLD_DEBTOR_NOTICE_REVIEW";
 return"DOCUMENT_REVIEW_ONLY"}
 const mxc=[["CFDI only",{contract:false},"HOLD_EVIDENCE"],["no RUG",{},"HOLD_RUG_THIRD_PARTY_EFFECT_REVIEW"],["RUG not notice",{rug:true},"HOLD_DEBTOR_NOTICE_REVIEW"],["mandate candidate",{rug:true,mandate:true},"DOCUMENT_REVIEW_ONLY"],["notice candidate",{rug:true,notice:true},"DOCUMENT_REVIEW_ONLY"],["recourse unknown",{recourse:"UNKNOWN",rug:true,notice:true},"HOLD_EVIDENCE"],["no existence",{existence:false,rug:true,notice:true},"HOLD_EVIDENCE"],["different tenant",{tenantOk:false,rug:true,notice:true},"HOLD_EVIDENCE"],["non CFDI evidence reviewed",{cfdiVerified:false,rug:true,notice:true},"DOCUMENT_REVIEW_ONLY"]];
 for(const [id,p,e] of mxc)check("MX_FACTOR",id,mxReview({...mx,...p}),e);
 const br={country:"BR",instrument:"ESCRITURAL",taxDocument:true,recordVerified:false,titleHolder:false,permission:false,authorityVerified:true,tenantOk:true,phaseKnown:false};
 function brReview(x){if(x.country!=="BR"||x.tenantOk!==true||x.authorityVerified!==true)return"HOLD_EVIDENCE";if(x.instrument==="CARTULAR")return"HOLD_CARTULAR_APPLICABILITY_REVIEW";if(x.instrument!=="ESCRITURAL"||x.phaseKnown!==true)return"HOLD_PHASE_REVIEW";if(x.permission!==true)return"HOLD_CONSENT";if(x.recordVerified!==true||x.titleHolder!==true)return"HOLD_TITLE_EVIDENCE";return"DOCUMENT_REVIEW_ONLY"}
 const brc=[["paper",{instrument:"CARTULAR"},"HOLD_CARTULAR_APPLICABILITY_REVIEW"],["tax document alone",{},"HOLD_PHASE_REVIEW"],["phase but no authorization",{phaseKnown:true},"HOLD_CONSENT"],["no record",{phaseKnown:true,permission:true},"HOLD_TITLE_EVIDENCE"],["holder mismatch",{phaseKnown:true,permission:true,recordVerified:true},"HOLD_TITLE_EVIDENCE"],["verified fixture",{phaseKnown:true,permission:true,recordVerified:true,titleHolder:true},"DOCUMENT_REVIEW_ONLY"],["foreign tenant",{tenantOk:false,phaseKnown:true,permission:true,recordVerified:true,titleHolder:true},"HOLD_EVIDENCE"]];
 for(const [id,p,e] of brc)check("BR_DUPLICATA",id,brReview({...br,...p}),e);
 // Activity classification is a referral, not a determination of licensing.
 function perimeter(x){
 if(x.demo===true&&x.realData===false&&x.realService===false&&x.activity==="EDUCATION")return"RESEARCH_ONLY";
 if(!["CL","MX","BR"].includes(x.country)||typeof x.figure!=="string"||x.figure==="UNKNOWN")return"HOLD_PERIMETER";
 if(x.country==="CL"&&["THIRD_PARTY_CREDIT_ADVICE","INTERMEDIATION","CROWDFUNDING","CUSTODY","ORDER_ROUTING","ALT_TRADING","INVESTMENT_ADVICE"].includes(x.activity))return"REVIEW_CMF_TITLE_II";
 if(x.country==="CL"&&x.activity==="OWN_ACCOUNT_FACTORING")return"REVIEW_UAF_AND_ACTUAL_ACTIVITY";
 if(x.country==="MX"&&["SOFOM_ER","SOFOM_ENR"].includes(x.figure))return"REVIEW_LGOAAC_CONDUSEF_CNBV";
 if(x.country==="MX"&&x.activity==="OWN_ACCOUNT_FACTORING")return"REVIEW_LGTOC_AML_PERIMETER";
 if(x.country==="BR"&&["SCD","SEP"].includes(x.figure))return"REVIEW_BCB_AUTHORIZATION";
 if(x.country==="BR"&&x.activity==="OWN_ACCOUNT_FACTORING")return"REVIEW_COAF_FACTORING";
 return"HOLD_PERIMETER";
 }
 const pc=[["demo",{demo:true,realData:false,realService:false,activity:"EDUCATION"},"RESEARCH_ONLY"],
 ["demo real data",{demo:true,realData:true,realService:false,activity:"EDUCATION"},"HOLD_PERIMETER"],
 ["CL factoring",{country:"CL",figure:"COMMERCIAL",activity:"OWN_ACCOUNT_FACTORING"},"REVIEW_UAF_AND_ACTUAL_ACTIVITY"],
 ["CL advice",{country:"CL",figure:"SOFTWARE",activity:"THIRD_PARTY_CREDIT_ADVICE"},"REVIEW_CMF_TITLE_II"],
 ["CL intermediary",{country:"CL",figure:"COMMERCIAL",activity:"INTERMEDIATION"},"REVIEW_CMF_TITLE_II"],
 ["MX ENR",{country:"MX",figure:"SOFOM_ENR",activity:"OWN_ACCOUNT_FACTORING"},"REVIEW_LGOAAC_CONDUSEF_CNBV"],
 ["MX ER",{country:"MX",figure:"SOFOM_ER",activity:"OWN_ACCOUNT_FACTORING"},"REVIEW_LGOAAC_CONDUSEF_CNBV"],
 ["MX other",{country:"MX",figure:"COMMERCIAL",activity:"OWN_ACCOUNT_FACTORING"},"REVIEW_LGTOC_AML_PERIMETER"],
 ["BR SCD",{country:"BR",figure:"SCD",activity:"CREDIT"},"REVIEW_BCB_AUTHORIZATION"],
 ["BR SEP",{country:"BR",figure:"SEP",activity:"INTERMEDIATION"},"REVIEW_BCB_AUTHORIZATION"],
 ["BR factoring",{country:"BR",figure:"COMMERCIAL",activity:"OWN_ACCOUNT_FACTORING"},"REVIEW_COAF_FACTORING"],
 ["unknown",{country:"CL",figure:"UNKNOWN",activity:"OWN_ACCOUNT_FACTORING"},"HOLD_PERIMETER"]];
 for(const [id,p,e] of pc)check("PERIMETER",id,perimeter(p),e);
 // As-of rule versions. Dates are source-based only for dates verified; no other cross-border calendar inferred.
 function version(country,domain,at){if(date(at)===null)return"UNKNOWN";if(country==="CL"&&domain==="PRIVACY")return at>="2026-12-01"?"CL_19628_AS_AMENDED_21719":"CL_PRIOR_REGIME";if(country==="CL"&&domain==="SFA")return at>="2027-07-03"?"PHASE_AND_PARTICIPANT_REVIEW":"FUTURE_SFA_NOT_LIVE_ASSUMED";if(country==="MX"&&domain==="PRIVACY")return at>="2025-11-14"?"MX_LFPDPPP_2025_REFORM_REVIEW":at>="2025-03-21"?"MX_NEW_2025_REVIEW":"MX_HISTORICAL_REVIEW";return"UNKNOWN"}
 for(const [c,d,a,e] of [["CL","PRIVACY","2026-11-30","CL_PRIOR_REGIME"],["CL","PRIVACY","2026-12-01","CL_19628_AS_AMENDED_21719"],["CL","SFA","2026-12-03","FUTURE_SFA_NOT_LIVE_ASSUMED"],["CL","SFA","2027-07-02","FUTURE_SFA_NOT_LIVE_ASSUMED"],["CL","SFA","2027-07-03","PHASE_AND_PARTICIPANT_REVIEW"],["MX","PRIVACY","2026-12-03","MX_LFPDPPP_2025_REFORM_REVIEW"],["BR","SFA","2026-12-03","UNKNOWN"],["CL","PRIVACY","2026-13-01","UNKNOWN"]])check("VERSION",c+"/"+d+"/"+a,version(c,d,a),e);
 const consent={tenantOk:true,principalVerified:true,allowedPurpose:true,sourceAuthorized:true,revoked:false,consentValid:true,synthetic:false,realData:true,mode:"PRODUCTION",authorityApproved:false};
 function dataGate(x){if(x.tenantOk!==true||x.principalVerified!==true||x.allowedPurpose!==true||x.sourceAuthorized!==true||x.revoked!==false)return"DENY";
 if(x.mode==="DEMO")return x.synthetic===true&&x.realData===false?"ALLOW_SYNTHETIC_READ_ONLY":"DENY";
 if(x.realData===true)return"HOLD_REAL_DATA_R12_AND_RELEASE";
 return"DENY"}
 for(const [id,p,e] of [["real production",{},"HOLD_REAL_DATA_R12_AND_RELEASE"],["real demo",{mode:"DEMO"},"DENY"],["synthetic demo",{mode:"DEMO",synthetic:true,realData:false},"ALLOW_SYNTHETIC_READ_ONLY"],["revoked",{revoked:true},"DENY"],["foreign",{tenantOk:false},"DENY"],["unverified",{principalVerified:false},"DENY"],["purpose changed",{allowedPurpose:false},"DENY"],["unauthorized source",{sourceAuthorized:false},"DENY"],["owner yes still no release",{authorityApproved:true},"HOLD_REAL_DATA_R12_AND_RELEASE"]])check("PRIVACY",id,dataGate({...consent,...p}),e);
 function aml(x){if(x.kyb!==true||x.beneficialOwner!==true||x.listCheck!==true||x.scopeKnown!==true)return"HOLD_DDC_REVIEW";if(x.flag===true||x.pep===true)return"REFER_COMPLIANCE_REVIEW";return"DDC_FIXTURE_REVIEW_ONLY"}
 const amlbase={kyb:true,beneficialOwner:true,listCheck:true,scopeKnown:true,flag:false,pep:false};
 for(const [id,p,e] of [["complete",{},"DDC_FIXTURE_REVIEW_ONLY"],["PEP",{pep:true},"REFER_COMPLIANCE_REVIEW"],["signal",{flag:true},"REFER_COMPLIANCE_REVIEW"],["missing BF",{beneficialOwner:false},"HOLD_DDC_REVIEW"],["list unavailable",{listCheck:false},"HOLD_DDC_REVIEW"],["scope unknown",{scopeKnown:false},"HOLD_DDC_REVIEW"]])check("AML",id,aml({...amlbase,...p}),e);
 const effects=["APPROVE_CREDIT","DISBURSE","ASSIGN_RPETC","REGISTER_RUG","REGISTER_DUPLICATA","SEND_ROS","SEND_EXTERNAL","PAYMENT","MODIFY_LIMIT","FILE_CFDI"];
 const gate=(a)=>effects.includes(a)?"DENY_SIDE_EFFECT":a==="READ_SYNTHETIC"?"ALLOW_LOCAL_READ":"HOLD";
 for(const e of effects)check("NO_EFFECT",e,gate(e),"DENY_SIDE_EFFECT");check("NO_EFFECT","read",gate("READ_SYNTHETIC"),"ALLOW_LOCAL_READ");check("NO_EFFECT","unknown",gate("unknown"),"HOLD");
 // CL Art. 2 ter arithmetic only; not entitlement or accrual decision, no interest rate guessed.
 function fee(balance,qualified,overdue){if(!Number.isSafeInteger(balance)||balance<0||qualified!==true||overdue!==true)return null;return Number(BigInt(balance)*100n/100n)/100} // 1% in CLP, represented cents before division.
 for(const [id,b,q,o,e] of [["10M",10000000,true,true,100000],["partial",6000000,true,true,60000],["zero",0,true,true,0],["not due",10000000,true,false,null],["unknown applicability",10000000,null,true,null],["invalid balance",-1,true,true,null],["fraction not whole CLP",12.5,true,true,null]])check("FIN",id,fee(b,q,o),e);
 // Delay economics separate from legal interest, deterministic money cents.
 const econ=[];for(const d of [0,2,10,30]){const debt=7840000,annualBps=1200;const costCents=BigInt(debt)*BigInt(annualBps)*BigInt(d)*100n/(10000n*360n);econ.push({days:d,additionalFundingCostCLP:Number(costCents)/100,baselineMC1:69600,illustrativeMC1AfterExtraFunding:69600-Number(costCents)/100,legalInterest:"N/D",salarySavings:0})}
 check("FIN","zero day",econ[0].additionalFundingCostCLP,0);check("FIN","10 extra days",econ[2].additionalFundingCostCLP,26133.33);check("FIN","no inferred legal interest",econ.every(x=>x.legalInterest==="N/D"),true);check("FIN","no salary",econ.every(x=>x.salarySavings===0),true);
 const groups=Object.fromEntries([...new Set(QA.map(x=>x.group))].map(g=>[g,{pass:QA.filter(x=>x.group===g&&x.pass).length,total:QA.filter(x=>x.group===g).length}]));
 return {id:"FOI-REG-LAB-001",version:"1.0",fixtures:{calendar,inv,ic,term,tc,mx,mxc,br,brc,pc,consent,amlbase},results:{groups,economics:econ,productionGate:"BLOCK",noExternalEffects:true},qa:{pass:QA.filter(x=>x.pass).length,total:QA.length,checks:QA}};
}
const a=run(),b=run(),same=JSON.stringify(a)===JSON.stringify(b);a.qa.checks.push({group:'REPRO',id:'repeat identical V8',actual:same,expected:true,pass:same});a.qa.total++;a.qa.pass+=+same;console.log(JSON.stringify(a,null,2));
