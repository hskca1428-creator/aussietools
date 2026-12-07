export type GstMode='none'|'full'|'custom';
export type MoneySplit={payment:number;gstMode:GstMode;manualGst:number;expenses:number;taxRate:number;superRate:number;buffer:number};
export const splitExample:MoneySplit={payment:1100,gstMode:'full',manualGst:0,expenses:250,taxRate:25,superRate:10,buffer:100};
function amount(n:number,label:string,max=1e7){if(!Number.isFinite(n)||n<0||n>max||Math.abs(n*100-Math.round(n*100))>1e-6)throw new Error(label+' must be non-negative, no more than '+max.toLocaleString('en-AU')+' and use at most 2 decimal places.');return Math.round(n*100);}
export function splitMoney(v:MoneySplit){
 if(!['none','full','custom'].includes(v.gstMode))throw new Error('Choose a GST treatment.');
 const payment=amount(v.payment,'Payment'),expenses=amount(v.expenses,'Expenses'),buffer=amount(v.buffer,'Buffer');
 const gst=v.gstMode==='none'?0:v.gstMode==='full'?Math.round(payment/11):amount(v.manualGst,'GST collected');
 if(gst>payment)throw new Error('GST collected cannot exceed the payment received.');
 const taxBasisPoints=amount(v.taxRate,'Tax reserve percentage',100),superBasisPoints=amount(v.superRate,'Super reserve percentage',100);
 const afterGst=payment-gst,cashMargin=afterGst-expenses,reserveBase=Math.max(0,cashMargin);
 const tax=Math.round(reserveBase*taxBasisPoints/10000),superReserve=Math.round(reserveBase*superBasisPoints/10000);
 const allocated=gst+expenses+tax+superReserve+buffer,remaining=payment-allocated;
 return {payment,gst,afterGst,expenses,cashMargin,reserveBase,tax,superReserve,buffer,allocated,remaining,shortfall:Math.max(0,-remaining)};
}
export function splitSummary(r:ReturnType<typeof splitMoney>){const cash=(c:number)=>new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD'}).format(c/100);return 'AussieTools — Sole Trader Money Splitter\nPayment received: '+cash(r.payment)+'\nGST held: '+cash(r.gst)+'\nExpenses allocation: '+cash(r.expenses)+'\nTax reserve: '+cash(r.tax)+'\nOptional super reserve: '+cash(r.superReserve)+'\nBusiness buffer: '+cash(r.buffer)+'\n'+(r.remaining<0?'Plan shortfall: '+cash(r.shortfall):'Unallocated cash: '+cash(r.remaining))+'\nPlanning allocations only, not tax, BAS, super or safe-to-withdraw advice.\nhttps://www.aussietools.au/money/sole-trader-split';}
