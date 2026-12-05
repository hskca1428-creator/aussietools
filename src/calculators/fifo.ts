export type FifoOption = { on:number; off:number; shiftHours:number; travelOffDays:number; travelHours:number; leaveWeeks:number; takeHome:number; tripCost:number; awayDailyCost:number; annualOther:number };
export const fifoExamples:[FifoOption,FifoOption]=[
 {on:8,off:6,shiftHours:12,travelOffDays:1,travelHours:8,leaveWeeks:4,takeHome:100000,tripCost:120,awayDailyCost:15,annualOther:1200},
 {on:14,off:7,shiftHours:12,travelOffDays:1,travelHours:10,leaveWeeks:4,takeHome:115000,tripCost:150,awayDailyCost:20,annualOther:1200}
];
export function fifo(v:FifoOption){
 for(const [key,value] of Object.entries(v))if(!Number.isFinite(value)||value<0)throw new Error(key+' must be a finite, non-negative number.');
 if(!Number.isInteger(v.on)||v.on<1||v.on>365||!Number.isInteger(v.off)||v.off<1||v.off>365)throw new Error('On and off days must be whole numbers from 1 to 365.');
 if(v.shiftHours<=0||v.shiftHours>24)throw new Error('Shift hours must be above 0 and no more than 24.');
 if(v.travelOffDays>v.off)throw new Error('Travel days from time off cannot exceed rostered off days.');
 if(v.travelHours>(v.on+v.travelOffDays)*24-v.on*v.shiftHours)throw new Error('Travel hours outside shifts exceed the available away time. Check overlap with shift hours.');
 if(v.leaveWeeks>51)throw new Error('Weeks outside the roster must be between 0 and 51.');
 for(const key of ['takeHome','tripCost','awayDailyCost','annualOther'] as const)if(v[key]>1e7||Math.abs(v[key]*100-Math.round(v[key]*100))>1e-6)throw new Error('Money amounts must be no more than $10,000,000 and use at most 2 decimal places.');
 const cycleDays=v.on+v.off,activeDays=365-v.leaveWeeks*7,cycles=activeDays/cycleDays;
 const shifts=cycles*v.on,awayDays=cycles*(v.on+v.travelOffDays),homeDays=365-awayDays;
 const shiftHours=shifts*v.shiftHours,travelHours=cycles*v.travelHours,committedHours=shiftHours+travelHours;
 const travelCost=cycles*v.tripCost,awayCost=awayDays*v.awayDailyCost,costs=travelCost+awayCost+v.annualOther;
 const remaining=v.takeHome-costs;
 return {cycleDays,activeDays,cycles,shifts,awayDays,homeDays,shiftHours,travelHours,committedHours,travelCost,awayCost,costs,remaining,weeklyRemaining:remaining/52,effectiveHourly:remaining/committedHours,averageWeeklyHours:committedHours/52};
}
export function fifoSummary(a:ReturnType<typeof fifo>,b:ReturnType<typeof fifo>){return 'AussieTools — FIFO comparison (annual averages)\nJob B minus A: '+(b.remaining-a.remaining).toFixed(2)+' AUD/year after entered work costs; '+(b.awayDays-a.awayDays).toFixed(1)+' away days/year; '+(b.committedHours-a.committedHours).toFixed(1)+' shift + travel hours/year.\nIndividual pay and cost figures omitted. Differences still reveal financial information. Averages, not a calendar or tax calculation.\nhttps://www.aussietools.au/work/fifo-comparison';}
