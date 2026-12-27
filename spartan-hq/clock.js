/* Works out each worker's next run from its schedule, in Eastern time. */
const CLOCK=(()=>{
const Z='America/New_York',F=new Intl.DateTimeFormat('en-US',{timeZone:Z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'});
const parts=d=>{const o={};F.formatToParts(d).forEach(p=>o[p.type]=+p.value);return o};
const asUTC=o=>Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute);
function at(y,m,d,h,mi,tz){let t=Date.UTC(y,m,d,h,mi);if(tz==='UTC')return new Date(t);for(let i=0,g=t;i<3;i++){const off=asUTC(parts(new Date(g)))-g;g=t-off;if(i==2)return new Date(g)}}
function next(c,now=new Date()){const p=c.tz==='UTC'?{year:now.getUTCFullYear(),month:now.getUTCMonth()+1,day:now.getUTCDate()}:parts(now),[mi,hs,ds]=c.when;
 for(let i=0;i<9;i++){const day=new Date(Date.UTC(p.year,p.month-1,p.day+i));if(ds&&!ds.includes(day.getUTCDay()))continue;
  for(const h of hs){const r=at(day.getUTCFullYear(),day.getUTCMonth(),day.getUTCDate(),h,mi,c.tz);if(r>now)return r}}return null}
const dayNo=d=>{const o=parts(d);return Math.round(Date.UTC(o.year,o.month-1,o.day)/864e5)};
function say(d,now=new Date()){const n=dayNo(d)-dayNo(now),t=new Intl.DateTimeFormat('en-US',{timeZone:Z,hour:'numeric',minute:'2-digit'}).format(d);
 const w=n===0?'Today':n===1?'Tomorrow':n===-1?'Yesterday':new Intl.DateTimeFormat('en-US',Math.abs(n)<7&&n>0?{timeZone:Z,weekday:'short'}:{timeZone:Z,month:'short',day:'numeric'}).format(d);return w+', '+t}
return{next,say}})();
if(typeof module!=='undefined')module.exports=CLOCK;
