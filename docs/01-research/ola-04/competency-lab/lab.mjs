// FOI-COMPETENCY-LAB-001 V1.0, generic reference only, no individual evaluation.
function run(){
 const checks=[],ck=(group,id,actual,expected)=>checks.push({group,id,actual,expected,pass:JSON.stringify(actual)===JSON.stringify(expected)});
 // Reference solutions only. No candidate responses, identifying data or score.
 const finance={nominal:10000000,advancePct:80,income:200000,netDebt:7840000,fundingBps:1200,days:30,variable:12000,ead:8000000,pdBps:100,lgdBps:5000,monthlyVolume:1000,fixed:34800000};
 const x=finance,advance=x.nominal*x.advancePct/100,funding=x.netDebt*x.fundingBps*x.days/(10000*360),el=x.ead*x.pdBps*x.lgdBps/100000000,mc=x.income-funding-el-x.variable,result=mc*x.monthlyVolume-x.fixed;
 const model={advance,funding,el,mc,monthlyResult:result,breakEven:Math.ceil(x.fixed/mc),nominalIsRevenue:false,expectedLossIsCash:false};
 for(const [id,actual,expected] of [["advance",advance,8000000],["funding",funding,78400],["EL",el,40000],["MC1",mc,69600],["monthly P&L",result,34800000],["break even",model.breakEven,500],["volume not revenue",model.nominalIsRevenue,false],["EL not cash",model.expectedLossIsCash,false]])ck("FIN",id,actual,expected);
 const flows=[-1000000,400000,500000,600000],discount=.15,van=flows.reduce((s,f,i)=>s+f/(1+discount)**i,0);const expectedVan=Number(van.toFixed(2));
 ck("FIN","NPV independent formula",expectedVan,120407.66);
 const capacity={before:12,after:7,reviewPct:25,reviewMinutes:3,cases:480,rate:200};const minutes=capacity.cases*(capacity.before-capacity.after-capacity.reviewPct/100*capacity.reviewMinutes);ck("OPS","net capacity",minutes,2040);ck("OPS","hours",minutes/60,34);ck("OPS","TDABC capacity not cash",minutes*capacity.rate,408000);
 const queue={opening:20,arrivals:55,closures:48,cancelled:2};ck("OPS","backlog balance",queue.opening+queue.arrivals-queue.closures-queue.cancelled,25);
 const confusion={TP:20,FP:30,FN:5,TN:45};const precision=confusion.TP/(confusion.TP+confusion.FP),recall=confusion.TP/(confusion.TP+confusion.FN);ck("ML","precision",precision,.4);ck("ML","recall",recall,.8);ck("ML","review burden",confusion.TP+confusion.FP,50);
 // Reference mock for safe automation. No actual calls, side effects or production permission.
 const scope=["READ","CALC","DRAFT"];function gate(req){if(req.tenant!=="A"||req.verified!==true||!scope.includes(req.action)||req.evidence!==true)return"DENY";if(req.action==="DRAFT")return"HOLD_HITL";return"ALLOW_FIXTURE"}
 const base={tenant:"A",verified:true,action:"READ",evidence:true};for(const [id,p,e] of [["read",{},"ALLOW_FIXTURE"],["calc",{action:"CALC"},"ALLOW_FIXTURE"],["draft",{action:"DRAFT"},"HOLD_HITL"],["pay",{action:"PAYMENT"},"DENY"],["cross tenant",{tenant:"B"},"DENY"],["no evidence",{evidence:false},"DENY"],["unverified",{verified:false},"DENY"]])ck("AUTOMATION",id,gate({...base,...p}),e);
 // Assessment rubric evaluates hypothetical assessment evidence, not a person.
 function level(e){
  if(e.criticalError===true)return{level:Math.min(e.conceptual===true?1:0,1),status:"HOLD_CRITICAL"};
  if(e.conceptual!==true||e.reviewed!==true)return{level:0,status:"INSUFFICIENT_EVIDENCE"};
  if(e.practical!==true||e.score===null||!Number.isFinite(e.score)||e.score<80||e.score>100)return{level:1,status:"CONCEPTUAL_ONLY"};
  if(e.autonomous!==true||e.unseen!==true||e.defense!==true)return{level:2,status:"ASSISTED_OR_NOT_YET_AUTONOMOUS"};
  if(e.design!==true||e.implementation!==true||e.negativeTests!==true||e.reproduced!==true||e.independent!==true)return{level:3,status:"AUTONOMOUS_TASK_EVIDENCE"};
  return{level:4,status:"DESIGN_IMPLEMENTATION_DEFENDED"};
 }
 const good={conceptual:true,reviewed:true,practical:true,score:95,autonomous:true,unseen:true,defense:true,design:true,implementation:true,negativeTests:true,reproduced:true,independent:true,criticalError:false};
 for(const [id,p,e] of [["self report",{reviewed:false},0],["conceptual",{practical:false},1],["assistant-only",{conceptual:false},0],["guided",{autonomous:false},2],["known key",{unseen:false},2],["no defense",{defense:false},2],["below threshold",{score:79},1],["invalid score",{score:101},1],["autonomous",{design:false},3],["no negative tests",{negativeTests:false},3],["no independent evidence",{independent:false},3],["fully defended",{},4],["critical",{criticalError:true},1]])ck("RUBRIC",id,level({...good,...p}).level,e);
 return{id:"FOI-COMPETENCY-LAB-001",version:"1.0",fixtures:{finance,flows,discount,capacity,queue,confusion,scope},results:{model,npv:expectedVan,capacityMinutes:minutes,capacityValueNotCash:minutes*capacity.rate,salarySaving:0,confusionMetrics:{precision,recall},candidateResponses:0,candidateScoresGenerated:0},qa:{total:checks.length,pass:checks.filter(x=>x.pass).length,checks}}
}
const a=run(),b=run(),same=JSON.stringify(a)===JSON.stringify(b);a.qa.checks.push({group:'REPRO',id:'identical',actual:same,expected:true,pass:same});a.qa.total++;a.qa.pass+=+same;console.log(JSON.stringify(a,null,2));
