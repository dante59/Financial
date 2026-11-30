// FOI-STAT-LAB-001 isolated synthetic research; Node >=18, no packages.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const read=p=>JSON.parse(fs.readFileSync(path.join(here,p),'utf8'));
function run(pm,queue){
 const sum=x=>x.reduce((a,b)=>a+b,0),mean=x=>sum(x)/x.length,sd=x=>Math.sqrt(sum(x.map(v=>(v-mean(x))**2))/(x.length-1)),dot=(x,y)=>sum(x.map((v,i)=>v*y[i])),q=(x,p)=>{let s=[...x].sort((a,b)=>a-b),k=(s.length-1)*p,i=Math.floor(k);return s[i]+(s[Math.min(i+1,s.length-1)]-s[i])*(k-i)};
 const stats=x=>({n:x.length,min:Math.min(...x),max:Math.max(...x),mean:mean(x),sd:sd(x),variance:sd(x)**2,p25:q(x,.25),p50:q(x,.5),p75:q(x,.75),p90:q(x,.9),p95:q(x,.95),iqr:q(x,.75)-q(x,.25),mad:q(x.map(v=>Math.abs(v-q(x,.5))),.5)});
 const rng=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return (((t^(t>>>14))>>>0)+.5)/4294967296}};
 const normal=r=>Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r());
 const corr=(x,y)=>{let mx=mean(x),my=mean(y),a=x.map(v=>v-mx),b=y.map(v=>v-my);return dot(a,b)/Math.sqrt(dot(a,a)*dot(b,b))};
 const rank=x=>{const ix=x.map((v,i)=>({v,i})).sort((a,b)=>a.v-b.v),out=[];for(let i=0;i<ix.length;){let j=i+1;while(j<ix.length&&ix[j].v===ix[i].v)j++;for(let k=i;k<j;k++)out[ix[k].i]=(i+1+j)/2;i=j;}return out};
 // Abramowitz-Stegun normal CDF approximation; no extreme-tail inference.
 const cdf=z=>{const x=Math.abs(z),t=1/(1+.2316419*x),v=1-Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)*t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>=0?v:1-v};
 const z95=1.959963984540054, z80=.8416212335729143;
 const wilson=(x,n)=>{if(!n)return null;const p=x/n,k=z95*z95,d=1+k/n,c=(p+k/(2*n))/d,h=z95*Math.sqrt(p*(1-p)/n+k/(4*n*n))/d;return [Math.max(0,c-h),Math.min(1,c+h)]};
 const ab=(a,n,b,m)=>{const p=a/n,r=b/m,delta=r-p,pool=(a+b)/(n+m),se=Math.sqrt(pool*(1-pool)*(1/n+1/m)),z=se?delta/se:null,A=wilson(a,n),B=wilson(b,m);return {a,n,b,m,p,r,delta,relative:p?delta/p:null,z,pvalue:z===null?null:2*(1-cdf(Math.abs(z))),ci:[delta-Math.sqrt((r-B[0])**2+(A[1]-p)**2),delta+Math.sqrt((B[1]-r)**2+(p-A[0])**2)],wilsonA:A,wilsonB:B}};
 const need=(p,r)=>{const mid=(p+r)/2;return Math.ceil((z95*Math.sqrt(2*mid*(1-mid))+z80*Math.sqrt(p*(1-p)+r*(1-r)))**2/(r-p)**2)};
 const funded=pm.cases.filter(c=>c.outcome==="funded"), durations=funded.map(c=>c.duration),desc={all:stats(pm.cases.map(c=>c.duration)),funded:stats(durations),fundedSla:durations.filter(v=>v<=180).length/durations.length,byVariant:Object.fromEntries([...new Set(pm.cases.map(c=>c.variant))].map(v=>[v,stats(pm.cases.filter(c=>c.variant===v).map(c=>c.duration))]))};
 const tickets=[2,3,4,5,6,8,10,12,15,80].map(x=>x*1e6);desc.tickets=stats(tickets);desc.ticketWithoutMax=stats(tickets.slice(0,-1));desc.ticketNominal=sum(tickets);
 // Cohort matrix: fully mature cells only; null future. Synthetic aggregated counts.
 const cohortInput=[{cohort:"C1",n:100,defaultCounts:[2,4,6,8],repeatCounts:[20,40,55,65]},{cohort:"C2",n:120,defaultCounts:[3,6,9,null],repeatCounts:[30,50,66,null]},{cohort:"C3",n:80,defaultCounts:[1,3,null,null],repeatCounts:[16,32,null,null]}];
 const cohorts=cohortInput.map(c=>({...c,defaultRates:c.defaultCounts.map(x=>x===null?null:x/c.n),repeatRates:c.repeatCounts.map(x=>x===null?null:x/c.n)}));
 const cohortAggregate=Array.from({length:4},(_,i)=>{const c=cohorts.filter(x=>x.defaultCounts[i]!==null);return {mob:i+1,n:sum(c.map(x=>x.n)),defaults:sum(c.map(x=>x.defaultCounts[i])),repeat:sum(c.map(x=>x.repeatCounts[i])),defaultRate:sum(c.map(x=>x.defaultCounts[i]))/sum(c.map(x=>x.n)),repeatRate:sum(c.map(x=>x.repeatCounts[i]))/sum(c.map(x=>x.n))}});
 const survivalData=[[10,1],[15,0],[20,1],[20,0],[25,1],[30,0],[35,1],[40,0],[45,0],[50,0]].map(([time,event],i)=>({id:i+1,time,event}));
 let S=1;const km=[...new Set(survivalData.map(x=>x.time))].sort((a,b)=>a-b).map(t=>{let n=survivalData.filter(x=>x.time>=t).length,d=survivalData.filter(x=>x.time===t&&x.event).length,c=survivalData.filter(x=>x.time===t&&!x.event).length;S*=1-d/n;return {t,n,d,c,survival:S,cumulative:1-S}});
 const km30=km.find(x=>x.t===30).cumulative;
 // Simpson reversal on observed groups; 50/50 common standardization, not causal proof.
 const simpson=[{segment:"standard",a:80,n:100,b:171,m:200},{segment:"complex",a:45,n:100,b:10,m:20}];
 const crudeA=sum(simpson.map(x=>x.a))/sum(simpson.map(x=>x.n)),crudeB=sum(simpson.map(x=>x.b))/sum(simpson.map(x=>x.m));
 // replace with actual reversal: A high proportion easy, B mostly hard, B improves each.
 const simpsonRows=[{segment:"standard",a:160,n:200,b:85,m:100},{segment:"complex",a:10,n:20,b:110,m:200}];
 const simpleA=sum(simpsonRows.map(x=>x.a))/sum(simpsonRows.map(x=>x.n)),simpleB=sum(simpsonRows.map(x=>x.b))/sum(simpsonRows.map(x=>x.m)),standardA=mean(simpsonRows.map(x=>x.a/x.n)),standardB=mean(simpsonRows.map(x=>x.b/x.m));
 const simpsonResult={rows:simpsonRows,crudeA:simpleA,crudeB:simpleB,crudeDelta:simpleB-simpleA,standardA,standardB,standardDelta:standardB-standardA};
 const did={treatedBefore:0.27,treatedAfter:.35,controlBefore:.30,controlAfter:.33};did.effect=(did.treatedAfter-did.treatedBefore)-(did.controlAfter-did.controlBefore);
 // Regression D6, 400 chronological independent cases, known predictors at receipt.
 const rr=rng(150014);const regData=Array.from({length:400},(_,i)=>{let complex=rr()<.3?1:0,backlog=Math.round(2+rr()*12+complex*5),y=60+3.5*backlog+42*complex+(complex?16:8)*normal(rr);return {id:i+1,split:i<300?"train":"holdout",complex,backlog,leadMin:y}});
 const inverse=A=>{const n=A.length,M=A.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>i===j?1:0)]);for(let i=0;i<n;i++){let k=i;for(let j=i+1;j<n;j++)if(Math.abs(M[j][i])>Math.abs(M[k][i]))k=j;[M[i],M[k]]=[M[k],M[i]];const v=M[i][i];if(Math.abs(v)<1e-10)throw Error("singular");M[i]=M[i].map(x=>x/v);for(let j=0;j<n;j++)if(j!==i){let a=M[j][i];M[j]=M[j].map((x,l)=>x-a*M[i][l])}}return M.map(r=>r.slice(n))};
 const errors=(pred,real,scale=null)=>{const e=pred.map((v,i)=>v-real[i]);return {n:e.length,bias:mean(e),mae:mean(e.map(Math.abs)),rmse:Math.sqrt(mean(e.map(x=>x*x))),wape:sum(e.map(Math.abs))/sum(real.map(Math.abs)),mase:scale===null?null:mean(e.map(Math.abs))/scale}};
 const fit=(data,features)=>{const X=data.map(r=>[1,...features.map(k=>r[k])]),y=data.map(r=>r.leadMin),k=X[0].length,xtx=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>sum(X.map(x=>x[i]*x[j])))),iv=inverse(xtx),xty=Array.from({length:k},(_,i)=>sum(X.map((x,j)=>x[i]*y[j]))),beta=iv.map(row=>dot(row,xty)),pred=X.map(x=>dot(x,beta)),res=y.map((v,i)=>v-pred[i]),lev=X.map(x=>dot(x,iv.map(row=>dot(row,x)))),se=Array.from({length:k},(_,j)=>Math.sqrt(sum(X.map((x,i)=>(dot(iv[j],x)*res[i]/(1-lev[i]))**2))));
 const hold=regData.filter(r=>r.split==="holdout"),hpred=hold.map(r=>dot([1,...features.map(k=>r[k])],beta));return {features,beta,hc3SE:se,hc3CI:beta.map((b,i)=>[b-z95*se[i],b+z95*se[i]]),r2:1-sum(res.map(x=>x*x))/sum(y.map(x=>(x-mean(y))**2)),residualSum:sum(res),orthogonality:Array.from({length:k},(_,j)=>sum(X.map((x,i)=>x[j]*res[i]))),train:errors(pred,y),holdout:errors(hpred,hold.map(r=>r.leadMin)),residualSDStandard:sd(res.filter((_,i)=>data[i].complex===0)),residualSDComplex:sd(res.filter((_,i)=>data[i].complex===1))}};
 const train=regData.filter(r=>r.split==="train"),x=train.map(r=>r.backlog),y=train.map(r=>r.leadMin);
 const regression={pearson:corr(x,y),spearman:corr(rank(x),rank(y)),simple:fit(train,["backlog"]),multiple:fit(train,["backlog","complex"]),knownCoefficients:[60,3.5,42]};
 // Novelty detection frozen reference: service time mixture; injected anomaly label only in scoring evaluation.
 const ar=rng(670014);const anomalyData=Array.from({length:360},(_,i)=>{const complex=i%5===0||i%5===1?1:0,split=i<240?"reference":"holdout",j=i-240,injected=split==="holdout"&&j%10===(Math.floor(j/10)%2===0?0:3)?1:0;let service=Math.max(1,(complex?30:12)+(complex?5:2.5)*normal(ar))+injected*(complex?22:16);return {id:i+1,split,complex,service,injected}});
 const ref=anomalyData.filter(r=>r.split==="reference"),hold=anomalyData.filter(r=>r.split==="holdout");
 const fence=x=>{let s=stats(x);return {lo:s.p25-1.5*s.iqr,hi:s.p75+1.5*s.iqr,median:s.p50,mad:s.mad}};
 const global=fence(ref.map(r=>r.service)),seg=[0,1].map(c=>fence(ref.filter(r=>r.complex===c).map(r=>r.service)));
 const confusion=pred=>{let tp=0,fp=0,tn=0,fn=0;for(const r of hold){const p=pred(r);if(p&&r.injected)tp++;else if(p)fp++;else if(r.injected)fn++;else tn++}return {tp,fp,tn,fn,precision:tp/(tp+fp),recall:tp/(tp+fn),f1:2*tp/(2*tp+fp+fn),fpr:fp/(fp+tn)}};
 const anomaly={reference:240,holdout:120,injected:hold.filter(r=>r.injected).length,injectedByClass:[0,1].map(c=>hold.filter(r=>r.injected&&r.complex===c).length),globalFence:global,segmentFences:seg,globalIQR:confusion(r=>r.service<global.lo||r.service>global.hi),segmentIQR:confusion(r=>r.service<seg[r.complex].lo||r.service>seg[r.complex].hi),segmentMAD:confusion(r=>Math.abs(.67448975*(r.service-seg[r.complex].median)/seg[r.complex].mad)>3.5)};
 // Control chart: phase I synthetic inspected lots, frozen phase II. P-chart and normalized EWMA/CUSUM.
 const sizes=[180,200,220,160,250],d0=[11,12,14,8,15,10,13,11,9,14,12,10,15,10,16,9,12,14,8,13];
 const phase1=d0.map((d,i)=>({week:i+1,n:sizes[i%5],d}));
 const p0=sum(phase1.map(r=>r.d))/sum(phase1.map(r=>r.n));
 let ew=0,cp=0,cn=0;const phase2=[12,13,16,30,23,25,24,26].map((d,i)=>({week:i+21,n:200,d}));
 const spcRows=[...phase1,...phase2].map(r=>{let p=r.d/r.n,se=Math.sqrt(p0*(1-p0)/r.n),lcl=Math.max(0,p0-3*se),ucl=Math.min(1,p0+3*se),z=(p-p0)/se,phase=r.week<=20?"I":"II",result={...r,phase,p,lcl,ucl,z,pFlag:p<lcl||p>ucl};if(phase==="II"){ew=.2*z+.8*ew;cp=Math.max(0,cp+z-.5);cn=Math.max(0,cn-z-.5);const bound=3*Math.sqrt(.2/1.8*(1-.8**(2*(r.week-20))));Object.assign(result,{ewma:ew,ewmaBound:bound,ewmaFlag:Math.abs(ew)>bound,cusumPlus:cp,cusumMinus:cn,cusumFlag:Math.max(cp,cn)>5})}return result});
 const spc={p0,n1:sum(phase1.map(r=>r.n)),defects1:sum(d0),phase1Flags:spcRows.filter(r=>r.phase==="I"&&r.pFlag).map(r=>r.week),pFlags:spcRows.filter(r=>r.phase==="II"&&r.pFlag).map(r=>r.week),ewmaFlags:spcRows.filter(r=>r.ewmaFlag).map(r=>r.week),cusumFlags:spcRows.filter(r=>r.cusumFlag).map(r=>r.week),rows:spcRows};
 // A/B, C2 hypothetical contrast; genuine synthetic random assignment of 1200 independent pseudo-companies.
 const historic=ab(54,200,70,200),nPer=need(.27,.35);
 const assign=rng(921014),pot=rng(412014),labels=Array.from({length:1200},(_,i)=>i<600?0:1);
 for(let i=labels.length-1;i>0;i--){const j=Math.floor(assign()*(i+1));[labels[i],labels[j]]=[labels[j],labels[i]]}
 const trial=labels.map((a,i)=>{const u=pot(),v=pot(),y0=+(u<.27),y1=+(u<.35);return {id:i+1,arm:a?"B":"A",funded:a?y1:y0,critical:+(v<(a?.003:.002)),y0,y1}});
 const A=trial.filter(r=>r.arm==="A"),B=trial.filter(r=>r.arm==="B"),trialResult=ab(sum(A.map(r=>r.funded)),A.length,sum(B.map(r=>r.funded)),B.length),guardA=sum(A.map(r=>r.critical)),guardB=sum(B.map(r=>r.critical));
 const mc=rng(812014);const bin=(n,p)=>{let s=0;for(let i=0;i<n;i++)s+=+(mc()<p);return s};const reps=2000;
 const power=[200,nPer,600].map(n=>{let reject=0,nullReject=0;for(let i=0;i<reps;i++){let t=ab(bin(n,.27),n,bin(n,.35),n),h=ab(bin(n,.27),n,bin(n,.27),n);reject+=+(t.pvalue!==null&&t.pvalue<.05);nullReject+=+(h.pvalue!==null&&h.pvalue<.05)}return {n,reps,power:reject/reps,typeI:nullReject/reps,powerMCSE:Math.sqrt((reject/reps)*(1-reject/reps)/reps),typeIMCSE:Math.sqrt((nullReject/reps)*(1-nullReject/reps)/reps)}});
 const econ=d=>200*d*(69600-6960)-150000;
 const experiment={historic,trial:trialResult,trueFiniteATE:mean(trial.map(r=>r.y1-r.y0)),nPer,extra10pct:Math.ceil(nPer/.9),power,guardrail:{a:guardA,b:guardB,nA:A.length,nB:B.length,wilsonA:wilson(guardA,A.length),wilsonB:wilson(guardB,B.length),zeroEventsUpper95:1-.05**(1/600),srmChi2:(A.length-600)**2/600+(B.length-600)**2/600},econHistoric:{point:econ(historic.delta),low:econ(historic.ci[0]),high:econ(historic.ci[1]),breakEvenDelta:150000/(200*(69600-6960))},econTrial:{point:econ(trialResult.delta),low:econ(trialResult.ci[0]),high:econ(trialResult.ci[1])}};
 // Forecast: 72 consecutive months CLP millions, rolling one-step, 36 train +18 validation+18 test.
 const fr=rng(818014),season=[-18,-12,2,0,5,9,-5,-8,3,6,14,32];const series=Array.from({length:72},(_,t)=>({t,month:`${2020+Math.floor(t/12)}-${String(t%12+1).padStart(2,"0")}`,actual:150+1.7*t+season[t%12]+5*normal(fr)-(t===66?35:0),split:t<36?"train":t<54?"validation":"test"}));
 const ys=series.map(r=>r.actual),scale=mean(ys.slice(12,36).map((v,i)=>Math.abs(v-ys[i])));
 const pred=(h,m)=>{const n=h.length;if(m==="naive")return h[n-1];if(m==="seasonal_naive")return h[n-12];if(m==="ma3")return mean(h.slice(-3));if(m==="seasonal_drift")return h[n-12]+mean(h.slice(-12).map((v,i)=>v-h[n-24+i]));throw Error("model")};
 const methods=["naive","seasonal_naive","ma3","seasonal_drift"],valRows=[],testRows=[];
 for(let t=36;t<72;t++){const r={...series[t]};for(const m of methods)r[m]=pred(ys.slice(0,t),m);(t<54?valRows:testRows).push(r)}
 const scores=(rows)=>Object.fromEntries(methods.map(m=>[m,errors(rows.map(r=>r[m]),rows.map(r=>r.actual),scale)]));
 const validation=scores(valRows),selected=[...methods].sort((a,b)=>validation[a].mae-validation[b].mae)[0],test=scores(testRows),radius=q(valRows.map(r=>Math.abs(r[selected]-r.actual)),.9);
 const forecastRows=[...series.slice(0,36),...valRows,...testRows.map(r=>({...r,selectedForecast:r[selected],lo:r[selected]-radius,hi:r[selected]+radius,covered:Math.abs(r[selected]-r.actual)<=radius}))];
 const forecast={selected,validation,test,scale,radius,coverage:testRows.filter(r=>Math.abs(r[selected]-r.actual)<=radius).length/testRows.length,shock:forecastRows[66],next:pred(ys,selected),nTrain:36,nValidation:18,nTest:18};
 // Independent guardrail tests; numeric fixture references manually known.
 const tests=[];const check=(name,actual,expected,tol=1e-8)=>{let pass=typeof expected==="boolean"?actual===expected:Math.abs(actual-expected)<=tol;tests.push({name,actual,expected,pass});if(!pass)throw Error(name+":"+actual+" vs "+expected)};
 check("quantile type 7",q([10,20,30,40,50],.9),46);check("mean",mean([1,2,3]),2);check("sample sd",sd([1,2,3]),1);check("pearson perfect",corr([1,2,3],[2,4,6]),1);check("spearman ties ranks",rank([2,1,2])[0],2.5);check("normal cdf zero",cdf(0),.5,1e-6);check("funded count",desc.funded.n,85);check("R04-C mean",desc.funded.mean,pm.metrics.avgFunded);check("R04-C P90",desc.funded.p90,270);check("R04-C SLA",desc.fundedSla,70/85);check("R04-C raw",pm.metrics.clean+pm.metrics.duplicates+pm.metrics.quarantine,pm.metrics.raw);check("R04-C DFG",pm.metrics.clean-pm.metrics.cases,pm.metrics.transitions);
 check("cohort MOB4 maturity",cohortAggregate[3].n,100);check("cohort MOB2 defaults",cohortAggregate[1].defaults,13);check("KM 30",km30,1-(9/10)*(7/8)*(5/6));check("Simpson reversal",simpsonResult.crudeDelta<0&&simpsonResult.standardDelta>0,true);check("DiD",did.effect,.05);check("OLS residual sum",regression.multiple.residualSum,0,1e-6);check("OLS orthogonality",regression.multiple.orthogonality.every(v=>Math.abs(v)<1e-5),true);check("OLS holdout improvement",regression.multiple.holdout.mae<regression.simple.holdout.mae,true);
 for(const m of ["globalIQR","segmentIQR","segmentMAD"]){const a=anomaly[m];check("anomaly balance "+m,a.tp+a.fp+a.tn+a.fn,120);check("anomaly positive balance "+m,a.tp+a.fn,12)}
 check("phase I count",phase1.length,20);check("phase II only flags",spc.pFlags.every(w=>w>=21),true);check("p-chart week 24",spc.pFlags.includes(24),true);check("C2 conversion delta",historic.delta,.08);check("C2 net",experiment.econHistoric.point,852240,1e-6);check("A/B equal assignment",A.length,600);check("A/B ITT total",A.length+B.length,1200);check("no SRM constructed",experiment.guardrail.srmChi2,0);check("A/B CI contains estimate",trialResult.ci[0]<=trialResult.delta&&trialResult.delta<=trialResult.ci[1],true);check("forecast no leakage first seasonal",valRows[0].seasonal_naive,ys[24]);check("forecast holdout rows",testRows.length,18);check("forecast training rows",series.filter(r=>r.split==="train").length,36);check("queue paired S2−S1",queue.summary.find(x=>x.id==="S2").metrics.sla.mean-queue.summary.find(x=>x.id==="S1").metrics.sla.mean,queue.pairs.find(x=>x.a==="S2"&&x.b==="S1").metrics.sla.mean,1e-10);check("TDABC",15600*200+8400*200,4800000);check("EL",10000000*.01*.4,40000);check("MC1",200000-78400-40000-12000,69600);
 check("injected standard",anomaly.injectedByClass[0],6);check("injected complex",anomaly.injectedByClass[1],6);
 return {desc,cohorts,cohortAggregate,km,km30,simpson:simpsonResult,did,regression,anomaly,spc,experiment,forecast,queuePair:queue.pairs.find(x=>x.a==="S2"&&x.b==="S1"),tests,data:{regression:regData,anomaly:anomalyData,survival:survivalData,trial,forecast:forecastRows}};
}
const r=run(read('../lab/RESULTS.json'),read('../queue-lab/RESULTS.json'));
console.log(JSON.stringify(r,null,2));
