export type PayFrequency='weekly'|'fortnightly'|'monthly'|'annual';
export type RentBudget={income:number;frequency:PayFrequency;incomeDrop:number;groceries:number;transport:number;utilities:number;childcare:number;debts:number;other:number;annualBills:number;savings:number;buffer:number};
export type RentalOption={rent:number;extra:number;bond:number;advance:number;moving:number};
export const rentExample:RentBudget={income:1800,frequency:'weekly',incomeDrop:0,groceries:250,transport:120,utilities:60,childcare:0,debts:80,other:90,annualBills:7800,savings:150,buffer:100};
export const rentalExamples:[RentalOption,RentalOption]=[{rent:600,extra:0,bond:2400,advance:1200,moving:500},{rent:700,extra:30,bond:2800,advance:1400,moving:500}];
export function rentBudget(budget:RentBudget,option:RentalOption){
 for(const value of [...Object.values(budget),...Object.values(option)])if(typeof value==='number'&&(!Number.isFinite(value)||value<0||value>1e9))throw new Error('Use valid non-negative amounts in each field.');
 const periods={weekly:52,fortnightly:26,monthly:12,annual:1};
 if(!Object.hasOwn(periods,budget.frequency)||budget.incomeDrop>100)throw new Error('Choose a pay frequency and an income drop from 0 to 100%.');
 const normalIncome=budget.income*periods[budget.frequency]/52;
 const income=normalIncome*(1-budget.incomeDrop/100);
 const commonCosts=budget.groceries+budget.transport+budget.utilities+budget.childcare+budget.debts+budget.other+budget.annualBills/52;
 const costs=commonCosts+option.extra;
 const afterCosts=income-costs-option.rent;
 const afterSavings=afterCosts-budget.savings;
 const remaining=afterSavings-budget.buffer;
 const rawCeiling=income-costs-budget.savings-budget.buffer;
 return {normalIncome,income,commonCosts,costs,afterCosts,afterSavings,remaining,monthlyRemaining:remaining*52/12,rentShare:income>0?option.rent/income*100:null,ceiling:Math.max(0,rawCeiling),rawCeiling,upfront:option.bond+option.advance+option.moving,annualRent:option.rent*52};
}
