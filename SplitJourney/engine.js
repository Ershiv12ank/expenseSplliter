/* All monetary arithmetic uses integer minor units (paise). */
(function(root){
const money = x => { const n=Number(x); return Number.isFinite(n)&&n>=0&&n<=1e10&&Math.abs(n*100-Math.round(n*100))<0.0001?Math.round(n*100):NaN; };
function allocate(total, selected, rule, values={}){
  if(!Number.isSafeInteger(total)||total<=0)throw Error('Enter a valid positive amount (up to 2 decimal places).');
  if(!selected.length)throw Error('Select at least one person.');
  if(new Set(selected).size!==selected.length)throw Error('Duplicate participants.');
  if(rule==='exact'){
    const result=Object.fromEntries(selected.map(id=>[id,money(values[id])]));
    if(Object.values(result).some(n=>!Number.isFinite(n))||selected.some(id=>values[id]===''||values[id]==null))throw Error('Enter a valid amount for every selected person.');
    if(Object.values(result).reduce((a,b)=>a+b,0)!==total)throw Error('Exact amounts must add up to the expense total.');
    return result;
  }
  if(!['equal','percent','shares'].includes(rule))throw Error('Choose a valid split rule.');
  const weights=selected.map(id=>rule==='equal'?1:Number(values[id]));
  if(weights.some((n,i)=>!Number.isFinite(n)||n<0||(rule!=='equal'&&(values[selected[i]]===''||values[selected[i]]==null))))throw Error('Enter valid non-negative values for selected people.');
  const sum=weights.reduce((a,b)=>a+b,0);
  if(rule==='percent'&&Math.abs(sum-100)>0.000001)throw Error('Percentages must add up to 100%.');
  if(sum<=0)throw Error('At least one share must be greater than zero.');
  const precise=weights.map(n=>total*n/sum);
  const base=precise.map(Math.floor);
  const rest=total-base.reduce((a,b)=>a+b,0);
  const order=precise.map((n,i)=>({i,remainder:n-base[i]})).sort((a,b)=>b.remainder-a.remainder||a.i-b.i);
  for(let i=0;i<rest;i++)base[order[i%order.length].i]++;
  return Object.fromEntries(selected.map((id,i)=>[id,base[i]]));
}
function balances(group){
  const result=Object.fromEntries(group.members.map(m=>[m.id,{id:m.id,paid:0,owed:0,sent:0,received:0,net:0}]));
  let total=0;
  for(const e of group.expenses){
    total+=e.amount;
    for(const [id,n] of Object.entries(e.payers||{[e.payer]:e.amount})) result[id].paid+=n;
    for(const [id,n] of Object.entries(e.split))result[id].owed+=n;
  }
  for(const p of group.payments){result[p.from].sent+=p.amount;result[p.to].received+=p.amount}
  for(const b of Object.values(result))b.net=b.paid-b.owed+b.sent-b.received;
  return {items:Object.values(result),total};
}
function settle(items){
  const credit=items.filter(b=>b.net>0).map(b=>({id:b.id,amount:b.net})).sort((a,b)=>b.amount-a.amount);
  const debt=items.filter(b=>b.net<0).map(b=>({id:b.id,amount:-b.net})).sort((a,b)=>b.amount-a.amount);
  const transfers=[];let i=0,j=0;
  while(i<debt.length&&j<credit.length){
    const amount=Math.min(debt[i].amount,credit[j].amount);
    transfers.push({from:debt[i].id,to:credit[j].id,amount});
    debt[i].amount-=amount;credit[j].amount-=amount;
    if(debt[i].amount===0)i++;
    if(credit[j].amount===0)j++;
  }
  return transfers;
}
root.SplitEngine={money,allocate,balances,settle};if(typeof module!=='undefined')module.exports=root.SplitEngine;
})(typeof window!=='undefined'?window:globalThis);
