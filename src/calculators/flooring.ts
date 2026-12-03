export type FloorRoom={id:string;name:string;length:number;width:number;deduction:number};
export type FloorProduct={coverage:number;packPrice:number;waste:number;sparePacks:number;accessories:number;delivery:number;labour:number};
export const floorRooms:FloorRoom[]=[{id:'living',name:'Living room',length:5,width:4,deduction:0},{id:'hall',name:'Hallway',length:4,width:1.2,deduction:0}];
export const floorProducts:[FloorProduct,FloorProduct]=[{coverage:2.2,packPrice:79,waste:10,sparePacks:0,accessories:150,delivery:80,labour:0},{coverage:2.4,packPrice:92,waste:10,sparePacks:0,accessories:150,delivery:80,labour:0}];
function valid(n:number,max:number,places:number,label:string){if(!Number.isFinite(n)||n<0||n>max||Math.abs(n*10**places-Math.round(n*10**places))>1e-6)throw new Error(label+' must be non-negative, within the displayed limit and use at most '+places+' decimal places.');}
export function flooring(rooms:FloorRoom[],p:FloorProduct){
 if(!rooms.length||rooms.length>100)throw new Error('Add between 1 and 100 rectangular areas.');
 let netMicro=0;
 const areas=rooms.map(room=>{if(!room.name.trim())throw new Error('Give every area a name.');valid(room.length,1000,3,'Length');valid(room.width,1000,3,'Width');valid(room.deduction,1e6,3,'Deducted area');if(room.length<=0||room.width<=0)throw new Error('Room length and width must be above 0.');
 const grossMicro=Math.round(room.length*1000)*Math.round(room.width*1000),deductionMicro=Math.round(room.deduction*1000)*1000;
 if(deductionMicro>grossMicro)throw new Error('An area deduction cannot exceed that rectangle’s area.');const micro=grossMicro-deductionMicro;netMicro+=micro;return {...room,gross:grossMicro/1e6,net:micro/1e6};});
 if(netMicro<=0)throw new Error('The net floor area must be above 0.');
 valid(p.coverage,10000,3,'Pack coverage');if(p.coverage<=0)throw new Error('Coverage per pack must be above 0.');valid(p.waste,100,2,'Waste percentage');
 for(const [key,value] of Object.entries(p))if(['packPrice','accessories','delivery','labour'].includes(key))valid(value,1e7,2,key);
 if(!Number.isInteger(p.sparePacks)||p.sparePacks<0||p.sparePacks>10000)throw new Error('Extra spare packs must be a whole number from 0 to 10,000.');
 // Integer area arithmetic avoids an extra pack at an exact decimal boundary.
 const numerator=BigInt(netMicro)*BigInt(10000+Math.round(p.waste*100));
 const denominator=10000n*BigInt(Math.round(p.coverage*1000))*1000n;
 const minimumPacks=Number((numerator+denominator-1n)/denominator),packs=minimumPacks+p.sparePacks;
 const netArea=netMicro/1e6,requiredArea=Number(numerator)/1e10;
 const purchasedArea=packs*Math.round(p.coverage*1000)/1000;
 const materialCents=packs*Math.round(p.packPrice*100);
 const totalCents=materialCents+Math.round(p.accessories*100)+Math.round(p.delivery*100)+Math.round(p.labour*100);
 if(!Number.isSafeInteger(totalCents))throw new Error("This budget is too large. Split the project into smaller plans.");
 return {areas,netArea,requiredArea,wasteArea:requiredArea-netArea,minimumPacks,packs,purchasedArea,roundingExtra:Math.max(0,minimumPacks*p.coverage-requiredArea),extraAboveFloor:purchasedArea-netArea,materialCost:materialCents/100,total:totalCents/100,costPerNetM2:totalCents/100/netArea};
}
