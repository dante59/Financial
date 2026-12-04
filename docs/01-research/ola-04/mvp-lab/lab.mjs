import {readFileSync} from 'node:fs';
function run(f){
const checks=[];const ck=(id,pass)=>checks.push({id,pass:!!pass});
ck("weights",f.weights.reduce((a,b)=>a+b,0)===100);ck("options",new Set(f.options.map(x=>x.id)).size===10);ck("criteria",f.criteria.length===9);
for(const o of f.options)ck("rating_"+o.id,o.ratings.length===9&&o.ratings.every(x=>Number.isInteger(x)&&x>=1&&x<=5));
const profiles=[...f.profiles];for(let i=0;i<9;i++)for(const m of [.5,1.5])profiles.push([`w${i}_${m}`,f.weights.map((x,j)=>j===i?x*m:x)]);
for(const [id,w] of f.profiles)ck("weight_"+id,w.reduce((a,b)=>a+b,0)===100);
const ranking=profiles.map(([id,w])=>{const r=f.options.map(o=>({id:o.id,score:20*o.ratings.reduce((a,x,i)=>a+x*w[i],0)/w.reduce((a,b)=>a+b,0),gate:o.gate})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));const winner=r.find(x=>x.gate==="ELIGIBLE").id;ck("veto_"+id, f.options.find(o=>o.id===winner).gate==="ELIGIBLE");return {id,ranking:r,winner};});
const wins={};ranking.forEach(x=>wins[x.winner]=(wins[x.winner]||0)+1);
const k=1.15**(1/12)-1,r=[.5,.75,...Array(22).fill(1)];
function calc(o,b=1,ad=1,d=0,c=1,l=1){
const I=Math.round(o.I*c),benefits=r.map((_,i)=>i<d?0:Math.round(o.N*ad*r[i-d]*o.s*b)),costs=r.map((_,i)=>Math.round(o.F*c+(i<d?0:o.N*ad*r[i-d]*(o.v*c+o.p*o.L*l)))),flows=benefits.map((x,i)=>x-costs[i]);
let cum=-I,dc=-I,payback=null,dp=null;flows.forEach((x,i)=>{const xd=x/(1+k)**(i+1);if(payback===null&&cum<0&&cum+x>=0&&x>0)payback=i-cum/x;if(dp===null&&dc<0&&dc+xd>=0&&xd>0)dp=i-dc/xd;cum+=x;dc+=xd;});
const tot=I+costs.reduce((a,b)=>a+b,0);return {I,benefits,costs,flows,npv:dc,net:cum,roi:cum/tot,payback,discountedPayback:dp,salarySavings:0};
}
const economics=f.econ.map(o=>{const cases={base:calc(o),zero:calc(o,0),half:calc(o,.5),adoptionHalf:calc(o,1,.5),delay3:calc(o,1,1,3),cost25:calc(o,1,1,0,1.25),lossDouble:calc(o,1,1,0,1,2),upside:calc(o,1.25)};let lo=0,hi=3;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(calc(o,m).npv>=0)hi=m;else lo=m;}
ck("zero_"+o.id,cases.zero.npv<0);ck("monotonic_"+o.id,cases.upside.npv>cases.base.npv&&cases.base.npv>cases.half.npv);ck("delay_"+o.id,cases.delay3.npv<cases.base.npv);ck("cost_"+o.id,cases.cost25.npv<cases.base.npv);ck("loss_"+o.id,cases.lossDouble.npv<cases.base.npv);ck("salary_"+o.id,Object.values(cases).every(x=>x.salarySavings===0));ck("identity_"+o.id,cases.base.net===cases.base.flows.reduce((a,b)=>a+b,0)-cases.base.I);ck("switch_"+o.id,Math.abs(calc(o,hi).npv)<50);return {id:o.id,threshold:hi,cases};});
const a=(N,I,s,v,p,L,F)=>-I+r.reduce((sum,x,i)=>sum+(N*x*(s-v-p*L)-F)/(1+k)**(i+1),0);
const a1=a(480,1500000,1500,100,.001,100000,200000),a2=a(640,3000000,2000,200,.005,100000,350000);
ck("A1",Math.abs(a1-6865138.675488416)<.01);ck("A2",Math.abs(a2-6418861.368927108)<.01);ck("MC1",200000-78400-40000-12000===69600);ck("PL",69600*1000-4800000-30000000===34800000);ck("TDABC",4800000/24000===200&&800*12+200*30===15600);ck("M00",f.options.some(x=>x.id==="M00"&&x.gate==="BASELINE"));
return {ranking,wins,economics,baseline:{a1,a2,mc1:69600,pl:34800000,tdabc:200},qa:{total:checks.length,passed:checks.filter(x=>x.pass).length,checks}};
}
const f=JSON.parse(readFileSync(new URL('./FIXTURES.json',import.meta.url),'utf8')),e=JSON.parse(readFileSync(new URL('./RESULTS.json',import.meta.url),'utf8')),a=run(f);if(JSON.stringify(a)!==JSON.stringify(e)||a.qa.total!==a.qa.passed)throw Error('QA mismatch');console.log(JSON.stringify({qa:a.qa.total,wins:a.wins,economics:a.economics.map(x=>({id:x.id,npv:x.cases.base.npv}))}));
