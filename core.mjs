const divide=(a,b)=>b===0?null:a/b;
export function calculate({spend,other,leads,rate,value,margin}){
 const all=[spend,other,leads,rate,value,margin];if(all.some(n=>!Number.isFinite(n)||n<0)||rate>100||margin>100||!Number.isInteger(leads))throw Error("Enter valid non-negative values and percentages between 0 and 100.");
 const customers=leads*rate/100,revenue=customers*value,cost=spend+other,gross=revenue*margin/100,profit=gross-cost;
 return {customers,revenue,cost,gross,profit,roas:divide(revenue,spend),cac:divide(cost,customers),roi:divide(profit,cost),cpl:divide(cost,leads),breakEven:cost===0?0:value*margin===0?null:Math.ceil(cost/(value*margin/100))};
}
