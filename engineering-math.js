/* V19: independent, unit-explicit engineering calculations. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ATNMath=api})(globalThis,()=>{
'use strict';
const valid=(v,min=0,max=Infinity)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
const requireV=(ok)=>{if(!ok)throw new RangeError('Invalid inputs')};
function storage(groups,days,reserve=0){
 requireV(groups.length>0&&valid(days,1,3650)&&valid(reserve,0,100));
 let mbps=0,daily=0;for(const g of groups){requireV(Number.isInteger(g.count)&&valid(g.count,1,100000)&&valid(g.mbps,.001,10000)&&valid(g.audio,0,10000)&&valid(g.hours,0,24)&&valid(g.activity,0,100));const rate=g.count*(g.mbps+g.audio/1000);mbps+=rate;daily+=rate*3600*g.hours*g.activity/100/8e6}
 return {mbps,daily,raw:daily*days,required:daily*days*(1+reserve/100),tib:daily*days*1e12/2**40};
}
function raid(n,size,level){requireV(Number.isInteger(n)&&valid(n,1,1000)&&valid(size,.001,1000));let effective;switch(level){case 'JBOD':case '0':requireV(level==='JBOD'||n>=2);effective=n;break;case '1':requireV(n===2);effective=1;break;case '5':requireV(n>=3);effective=n-1;break;case '6':requireV(n>=4);effective=n-2;break;case '10':requireV(n>=4&&n%2===0);effective=n/2;break;default:throw new RangeError('RAID')}return {raw:n*size,usable:effective*size,parity:(n-effective)*size,tib:effective*size*1e12/2**40}}
function poe(n,w,reserve,ports,budget,port){requireV(Number.isInteger(n)&&valid(n,1,100000)&&valid(w,.1,100)&&valid(reserve,0,100)&&Number.isInteger(ports)&&valid(ports,1,1000)&&valid(budget,1)&&valid(port,1,100));let capacity=Math.min(ports,Math.floor(budget/(w*(1+reserve/100))));return {load:n*w,required:n*w*(1+reserve/100),capacity,switches:w>port||capacity===0?null:Math.ceil(n/capacity),portOK:w<=port}}
function fiber(k,atten,connectors,connLoss,splices,spliceLoss,reserve,tx,rx){requireV([k,atten,connectors,connLoss,splices,spliceLoss,reserve].every(v=>valid(v))&&Number.isInteger(connectors)&&Number.isInteger(splices)&&valid(tx,-100,100)&&valid(rx,-100,100));let loss=k*atten+connectors*connLoss+splices*spliceLoss,budget=tx-rx;return {loss,budget,remaining:budget-loss-reserve}}
function ups(w,h,eff,usable,v,pf){requireV(valid(w,1)&&valid(h,.01,168)&&valid(eff,1,100)&&valid(usable,1,100)&&valid(v,1,1000)&&valid(pf,.01,1));return {wh:w*h/(eff/100)/(usable/100),ah:w*h/(eff/100)/(usable/100)/v,va:w/pf}}
function subnet(ip,prefix){const a=ip.split('.');requireV(a.length===4&&a.every(x=>/^\d{1,3}$/.test(x)&&Number(x)<=255)&&Number.isInteger(prefix)&&valid(prefix,0,32));const n=a.reduce((s,x)=>s*256+Number(x),0),size=2**(32-prefix),net=Math.floor(n/size)*size,last=net+size-1,fmt=x=>[24,16,8,0].map(s=>Math.floor(x/2**s)%256).join('.');return {network:fmt(net),mask:fmt(2**32-size),broadcast:prefix<31?fmt(last):'—',first:fmt(prefix<31?net+1:net),last:fmt(prefix<31?last-1:last),hosts:prefix<31?size-2:size}}
function tco(q,unit,install,annual,years,sell,discount){requireV(Number.isInteger(q)&&valid(q,1)&&[unit,install,annual,years,sell].every(v=>valid(v))&&valid(discount,0,100));const upfront=q*unit+install,price=sell*(1-discount/100);return {upfront,tco:upfront+annual*years,price,profit:price-upfront,margin:price>0?(price-upfront)/price*100:null}}
function rack(size,items){requireV(Number.isInteger(size)&&valid(size,1,60));const slots=Array(size).fill(null);for(const i of items){requireV(Number.isInteger(i.start)&&Number.isInteger(i.u)&&valid(i.start,1,size)&&valid(i.u,1,size)&&i.start+i.u-1<=size);for(let j=i.start-1;j<i.start+i.u-1;j++){requireV(!slots[j]);slots[j]=i.name}}return {slots,used:slots.filter(Boolean).length,free:slots.filter(x=>!x).length}}
return {storage,raid,poe,fiber,ups,subnet,tco,rack};
});
