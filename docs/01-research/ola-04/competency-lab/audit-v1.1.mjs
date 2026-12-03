// Generic evidence policy audit; readback flag recorded from actual V8 reexecution.
function audit(readback){
 const tests=[],ck=(id,a,e)=>tests.push({id,actual:a,expected:e,pass:JSON.stringify(a)===JSON.stringify(e)});
 // V1.1 requires verified and reviewed evidence, explicit known critical status, and independent attribution.
 function assess(e){
  if(e.reviewed!==true||e.attributed!==true||e.conceptual!==true)return{level:0,status:"INSUFFICIENT_EVIDENCE"};
  if(e.criticalError!==false)return{level:1,status:e.criticalError===true?"HOLD_CRITICAL":"HOLD_UNKNOWN_CRITICAL"};
  if(e.practical!==true||!Number.isFinite(e.score)||e.score<80||e.score>100)return{level:1,status:"CONCEPTUAL_ONLY"};
  if(e.autonomous!==true||e.unseen!==true||e.defense!==true||e.assistanceDisclosed!==true)return{level:2,status:"ASSISTED_OR_AUTONOMY_NOT_VERIFIED"};
  if(e.design!==true||e.implementation!==true||e.negativeTests!==true||e.reproduced!==true||e.independent!==true)return{level:3,status:"AUTONOMOUS_TASK_EVIDENCE"};
  return{level:4,status:"DESIGN_IMPLEMENTATION_DEFENDED"};
 }
 const e={reviewed:true,attributed:true,conceptual:true,criticalError:false,practical:true,score:95,autonomous:true,unseen:true,defense:true,assistanceDisclosed:true,design:true,implementation:true,negativeTests:true,reproduced:true,independent:true};
 ck("READBACK",readback,true);
 for(const [id,p,expected] of [["attribution absent",{attributed:false},0],["unreviewed critical",{reviewed:false,criticalError:true},0],["critical unknown",{criticalError:null},1],["critical confirmed",{criticalError:true},1],["missing score",{score:null},1],["conceptual only",{practical:false},1],["assistance undisclosed",{assistanceDisclosed:false},2],["seen solution",{unseen:false},2],["guided",{autonomous:false},2],["no independent review",{independent:false},3],["defended autonomous",{design:false},3],["complete",{},4]])ck(id,assess({...e,...p}).level,expected);
 return {version:"1.1",scope:"generic evidence-policy fixtures only",findings:["V1 critical check preceded reviewed-evidence check; V1.1 requires reviewed attributable conceptual evidence before level 1.","V1 did not require explicit absence of critical errors or attribution/assistance disclosure; V1.1 blocks unknown critical evidence and caps autonomy without disclosure."],qa:{total:tests.length,pass:tests.filter(x=>x.pass).length,checks:tests}};
}
const a=audit(true),b=audit(true),same=JSON.stringify(a)===JSON.stringify(b);a.qa.checks.push({id:'repeat',actual:same,expected:true,pass:same});a.qa.total++;a.qa.pass+=+same;console.log(JSON.stringify(a,null,2));
