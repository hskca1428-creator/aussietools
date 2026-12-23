export type CashEntry={id:string;name:string;kind:'customer'|'other'|'out';date:string;amount:number;repeat:'once'|'weekly'|'fortnightly';count:number};
export type CashPlan={start:string;opening:number;buffer:number;delayDays:number;entries:CashEntry[]};
const DAY=86400000;
export function dateDay(value:string){if(typeof value!=='string'||!/^20\d{2}-\d{2}-\d{2}$/.test(value))throw new Error('Use a valid date between 2000 and 2099.');const time=Date.parse(value+'T00:00:00Z');if(!Number.isFinite(time)||new Date(time).toISOString().slice(0,10)!==value)throw new Error('Use a valid calendar date.');return time/DAY;}
export const dayDate=(day:number)=>new Date(day*DAY).toISOString().slice(0,10);
export const addDays=(date:string,days:number)=>dayDate(dateDay(date)+days);
function cents(n:number,label:string,signed=false){if(typeof n!=='number'||!Number.isFinite(n)||Math.abs(n)>1e7||(!signed&&n<0)||Math.abs(n*100-Math.round(n*100))>1e-6)throw new Error(label+' must be within $10,000,000 and use at most 2 decimal places'+(signed?'.':' with no negative amounts.'));return Math.round(n*100);}
export function validateCashPlan(p:CashPlan){
 dateDay(p.start);cents(p.opening,'Opening cash',true);cents(p.buffer,'Cash buffer');
 if(!Number.isInteger(p.delayDays)||p.delayDays<0||p.delayDays>90)throw new Error('Late-payment delay must be a whole number from 0 to 90 days.');
 if(!Array.isArray(p.entries)||p.entries.length>200)throw new Error('Use no more than 200 cash entries.');
 const ids=new Set<string>();for(const e of p.entries){if(!e||typeof e.id!=='string'||!/^[a-zA-Z0-9_-]{1,64}$/.test(e.id)||ids.has(e.id))throw new Error('Each entry needs a unique valid ID.');ids.add(e.id);if(typeof e.name!=='string'||!e.name.trim()||e.name.length>80)throw new Error('Give every entry a name of up to 80 characters.');if(!['customer','other','out'].includes(e.kind)||!['once','weekly','fortnightly'].includes(e.repeat))throw new Error('Choose a valid entry type and repeat setting.');dateDay(e.date);cents(e.amount,'Entry amount');if(!Number.isInteger(e.count)||e.count<1||e.count>13||(e.repeat==='once'&&e.count!==1))throw new Error('Use 1 occurrence for a one-off entry, or 1 to 13 repeated occurrences.');}
 return p;
}
export function cashForecast(p:CashPlan,late=false){
 validateCashPlan(p);const start=dateDay(p.start),opening=cents(p.opening,'Opening cash',true),buffer=cents(p.buffer,'Cash buffer');
 const days=Array.from({length:91},(_,i)=>({date:dayDate(start+i),income:0,out:0,closing:0}));let before=0,after=0,delayedBeyond=0,beforeCount=0,afterCount=0;
 for(const e of p.entries){const interval=e.repeat==='weekly'?7:e.repeat==='fortnightly'?14:0;for(let n=0;n<e.count;n++){const original=dateDay(e.date)+interval*n,amount=cents(e.amount,'Entry amount');if(original<start){before+=amount;beforeCount++;continue;}const day=original+(late&&e.kind==='customer'?p.delayDays:0);if(day>=start+91){after+=amount;afterCount++;if(original<start+91&&late&&e.kind==='customer')delayedBeyond+=amount;continue;}const item=days[day-start];if(e.kind==='out')item.out+=amount;else item.income+=amount;}}
 let balance=opening,min=opening,minDate:string|null=null,firstNegative:string|null=opening<0?'opening':null,firstBelow:string|null=opening<buffer?'opening':null;
 for(const day of days){balance+=day.income-day.out;day.closing=balance;if(balance<min){min=balance;minDate=day.date;}if(firstNegative===null&&balance<0)firstNegative=day.date;if(firstBelow===null&&balance<buffer)firstBelow=day.date;}
 const weeks=Array.from({length:13},(_,i)=>{const slice=days.slice(i*7,i*7+7);return {start:slice[0].date,end:slice[6].date,opening:i===0?opening:days[i*7-1].closing,income:slice.reduce((s,d)=>s+d.income,0),out:slice.reduce((s,d)=>s+d.out,0),closing:slice[6].closing,low:Math.min(i===0?opening:days[i*7-1].closing,...slice.map(d=>d.closing))};});
 return {days,weeks,opening,buffer,min,minDate,firstNegative,firstBelow,ending:balance,totalIn:days.reduce((s,d)=>s+d.income,0),totalOut:days.reduce((s,d)=>s+d.out,0),bufferGap:Math.max(0,buffer-min),before,after,beforeCount,afterCount,delayedBeyond};
}
export function cashExample():CashPlan{return {start:'2026-12-28',opening:8000,buffer:3000,delayDays:14,entries:[
 {id:'sales',name:'Customer receipts',kind:'customer',date:'2026-12-30',amount:4500,repeat:'weekly',count:13},
 {id:'wages',name:'Payroll cash paid',kind:'out',date:'2026-12-29',amount:2200,repeat:'weekly',count:13},
 {id:'supplies',name:'Materials and running costs',kind:'out',date:'2026-12-31',amount:1200,repeat:'weekly',count:13},
 {id:'rent',name:'Premises payment',kind:'out',date:'2027-01-04',amount:1800,repeat:'once',count:1},
 {id:'tax',name:'Tax payment — example date',kind:'out',date:'2027-01-26',amount:4000,repeat:'once',count:1}
 ]};}
export function serializeCashPlan(p:CashPlan){validateCashPlan(p);return JSON.stringify({format:'aussietools-cash-flow',version:1,plan:p},null,2);}
export function parseCashPlan(text:string):CashPlan{if(text.length>250000)throw new Error('Plan file is too large. Maximum 250 KB.');let doc;try{doc=JSON.parse(text);}catch{throw new Error('That file is not valid JSON. Choose an AussieTools cash flow plan.');}if(!doc||doc.format!=='aussietools-cash-flow'||doc.version!==1||!doc.plan)throw new Error('Choose a version 1 AussieTools cash flow plan.');const q=doc.plan;validateCashPlan(q);return {start:q.start,opening:q.opening,buffer:q.buffer,delayDays:q.delayDays,entries:q.entries.map((e:CashEntry)=>({id:e.id,name:e.name,kind:e.kind,date:e.date,amount:e.amount,repeat:e.repeat,count:e.count}))};}
export const cashMoney=(c:number)=>new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD'}).format(c/100);
export function cashSummary(p:CashPlan){const a=cashForecast(p),b=cashForecast(p,true);return 'AussieTools — 13-week cash flow forecast\nPeriod: '+p.start+' to '+a.days[90].date+'\nOpening cash: '+cashMoney(a.opening)+'; minimum buffer: '+cashMoney(a.buffer)+'\nBase: ending '+cashMoney(a.ending)+'; lowest opening/day-end '+cashMoney(a.min)+'\nCustomer receipts '+p.delayDays+' days late: ending '+cashMoney(b.ending)+'; lowest opening/day-end '+cashMoney(b.min)+'\nCustomer receipts shifted beyond week 13: '+cashMoney(b.delayedBeyond)+'\nDaily net cash model, not an intraday guarantee. Forecast depends on entered receipts and payments.\nhttps://www.aussietools.au/business/cash-flow-planner';}
