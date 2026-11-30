// FOI-KPI-MASTER-001 isolated arithmetic research. Node >=18. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
function evaluate(op,a){
 const sum=x=>x.reduce((s,v)=>s+v,0),div=(n,d)=>d>0?n/d:null,ok=v=>Array.isArray(v)?v.every(ok):typeof v==="number"&&Number.isFinite(v);
 if(!a.every(ok))return null;
 const aligned=(x,y)=>Array.isArray(x)&&Array.isArray(y)&&x.length===y.length&&x.length>0;
 const dot=(x,y)=>aligned(x,y)?sum(x.map((v,i)=>v*y[i])):null;
 const scaled=(n,d,k)=>{const v=div(n,d);return v===null?null:v*k};
 let [x,y,z,w]=a;
 switch(op){
 case "sum":return x.length?sum(x):null;case "sub":return x-sum(a.slice(1));case "ratio":return div(x,y);case "pct":return scaled(x,y,100);case "ppm":return scaled(x,y,1e6);case "ceilratio":return y>0&&x>=0?Math.ceil(x/y):null;case "prod":return x.length?x.reduce((s,v)=>s*v,1):null;case "stock":return x+y-z-w;case "avg":return div(sum(x),x.length);case "quantile":{if(!x.length||y<0||y>1)return null;const t=[...x].sort((a,b)=>a-b),p=(t.length-1)*y,i=Math.floor(p);return t[i]+(t[Math.min(i+1,t.length-1)]-t[i])*(p-i)}
 case "weightedtotal":return dot(x,y);case "weightedavg":case "weightedavgpct":{const d=dot(x,y);return d===null||y.some(v=>v<0)?null:scaled(d,sum(y),op==="weightedavgpct"?100:1)}
 case "dot3":return aligned(x,y)&&aligned(x,z)&&x.every(v=>v>=0)&&y.every(v=>v>=0&&v<=1)&&z.every(v=>v>=0)?sum(x.map((v,i)=>v*y[i]*z[i])):null;
 case "hhi":return x.length&&x.every(v=>v>=0)&&sum(x)>0?1e4*sum(x.map(v=>(v/sum(x))**2)):null;
 case "max0diff":return Math.max(0,x-y);case "absdiff":return Math.abs(x-y);case "interest":return w>0?x*y*z/w:null;case "minreserve":return y.length?Math.max(0,x-Math.min(...y)):null;
 case "npv":return y>-1&&x.length?sum(x.map((v,i)=>v/(1+y)**i)):null;
 case "irr":{if(x.length<2||x[0]>=0||x.slice(1).some(v=>v<0)||!x.slice(1).some(v=>v>0))return null;const f=r=>sum(x.map((v,i)=>v/(1+r)**i));let lo=-.999999,hi=1;while(f(hi)>0&&hi<1e9)hi*=2;if(!(f(lo)>0&&f(hi)<=0))return null;for(let j=0;j<120;j++){const m=(lo+hi)/2;if(f(m)>0)lo=m;else hi=m}return 100*(lo+hi)/2}
 case "payback":{if(x[0]>=0)return 0;let a=x[0];for(let i=1;i<x.length;i++){if(a+x[i]>=0&&x[i]>0)return i-1-a/x[i];a+=x[i]}return null}
 case "ltv":return z>-1&&y>=0&&y<=1&&w>=1&&Number.isInteger(w)?sum(Array.from({length:w},(_,j)=>x*y**j/(1+z)**(j+1))):null;
 case "budget":return x>=0&&y>=0&&y<=1?x*(1-y):null;
 case "auc":return x.length&&y.length?sum(x.map(p=>sum(y.map(n=>p>n?1:p===n?.5:0))))/(x.length*y.length):null;
 case "brier":return aligned(x,y)&&x.every(v=>v>=0&&v<=1)&&y.every(v=>v===0||v===1)?sum(x.map((v,i)=>(v-y[i])**2))/x.length:null;
 case "mae":return aligned(x,y)?sum(x.map((v,i)=>Math.abs(v-y[i])))/x.length:null;
 case "wape":return aligned(x,y)?scaled(sum(x.map((v,i)=>Math.abs(v-y[i]))),sum(y.map(Math.abs)),100):null;
 case "psi":return aligned(x,y)&&x.every(v=>v>0)&&y.every(v=>v>0)&&Math.abs(sum(x)-1)<1e-8&&Math.abs(sum(y)-1)<1e-8?sum(x.map((v,i)=>(v-y[i])*Math.log(v/y[i]))):null;
 default:throw Error("unknown op "+op);
 }
}
const d=JSON.parse(fs.readFileSync(path.join(dir,'KPI-MASTER.json'),'utf8'));
const ref=JSON.parse(fs.readFileSync(path.join(dir,'QA-RESULTS.json'),'utf8'));
const checks=d.metrics.map(r=>{const actual=evaluate(r.operator,r.test.input);return {id:r.id,actual,expected:r.test.expected,pass:actual!==null&&Math.abs(actual-r.test.expected)<=r.test.tolerance}});
const ids=new Set(d.metrics.map(r=>r.id));
if(ids.size!==d.metrics.length||checks.some(r=>!r.pass))throw Error('KPI arithmetic/schema failure');
const extra=[["zero denominator",evaluate("pct",[0,0]),null],["negative denominator",evaluate("ratio",[3,-1]),null],["missing input",evaluate("ratio",[null,5]),null],["valid observed zero",evaluate("pct",[0,5]),0],["empty sum unknown",evaluate("sum",[[]]),null],["empty percentile",evaluate("quantile",[[],.9]),null],["mismatched vectors",evaluate("dot3",[[100],[.1,.2],[.4]]),null],["HHI zero exposure",evaluate("hhi",[[0,0]]),null],["HHI single group",evaluate("hhi",[[100]]),10000],["Brier out of range",evaluate("brier",[[1.2],[1]]),null],["AUC no negatives",evaluate("auc",[[.8],[]]),null],["AUC ties",evaluate("auc",[[.5],[.5]]),.5],["WAPE all zero",evaluate("wape",[[1],[0]]),null],["PSI zero bin",evaluate("psi",[[0,1],[.5,.5]]),null],["IRR unconventional",evaluate("irr",[[-100,250,-160]]),null],["payback no recovery",evaluate("payback",[[-100,10,10]]),null],["overload 110.5%",evaluate("pct",[26520,24000]),110.5],["stock identity",evaluate("stock",[40,1000,960,20]),60],["ratio weighting",evaluate("pct",[1+90,2+100]),100*91/102],["signed negative gap",evaluate("sub",[300,393]),-93],["no negative shortfall",evaluate("max0diff",[20,30]),0],["SLO zero budget",evaluate("budget",[1000,1]),0],["empty LTV horizon",evaluate("ltv",[50000,.9,.01,0]),null],["out of range PD",evaluate("dot3",[[100],[1.2],[.4]]),null]];
const edgeTests=extra.map(([name,actual,expected])=>({name,actual,expected,pass:expected===null?actual===null:actual!==null&&Math.abs(actual-expected)<1e-8}));
const hist=[["PL MC1",evaluate("sub",[200000,78400,40000,12000]),69600],["PL result",evaluate("sub",[69600000,4800000,30000000]),34800000],["TDABC reconciliation",3120000+1680000,4800000],["MC2 reconciliation",66480000-1680000-30000000,34800000],["EL HHI portfolio",evaluate("hhi",[[200,300,100,250,150]]),2250],["A1 VAN",evaluate("npv",[[-1500000,112000,268000,...Array(22).fill(424000)],1.15**(1/12)-1]),6865138.675488416],["A2 VAN",evaluate("npv",[[-3000000,66000,274000,...Array(22).fill(482000)],1.15**(1/12)-1]),6418861.368927108],["C1 VAN",evaluate("npv",[[-600000,...Array(24).fill(120000)],1.15**(1/12)-1]),1897905.8856827198],["C2 net",evaluate("sub",[16*69600,16*6960,150000]),852240],["R04-C raw reconcile",1130+3+2,1135],["R04-C SLA",evaluate("pct",[70,85]),82.3529411764706],["R04-C DFG",1130-100,1030],["R04-D utilization",evaluate("pct",[1400*13.68,24000]),79.8],["R04-D capacity freed",672*4/60,44.8],["R04-D ROI VAN",evaluate("npv",[[-1500000,236800,455200,...Array(22).fill(673600)],1.15**(1/12)-1]),11876464.73613893],["R04-D no saving VAN",evaluate("npv",[[-1500000,-267200,-300800,...Array(22).fill(-334400)],1.15**(1/12)-1]),-8361582.816488143],["Risk stress reserve",evaluate("minreserve",[20000000,[-105000000,94750000,232625000]]),125000000],["C1 cost reconcile",708000-354000,84000+270000],["OCEL unique money",6000000+4000000,10000000],["Funding need",100*7840000,784000000]];
const historical=hist.map(([name,actual,expected])=>({name,actual,expected,pass:Math.abs(actual-expected)<=Math.max(1e-8,Math.abs(expected)*1e-9)}));
if([...edgeTests,...historical].some(x=>!x.pass)||checks.length!==ref.summary.arithmetic)throw Error('Reconciliation failure');
console.log(JSON.stringify({checks,edgeTests,historical,passed:checks.length+edgeTests.length+historical.length},null,2));
