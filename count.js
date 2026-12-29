/* A small, private visitor counter (GoatCounter). No cookies, no names, no ads.
   Put the GoatCounter account name in CODE to turn it on. While CODE is empty, nothing is sent.
   Page addresses are sent without anything after the "?", so a hero's name in an invite is never shared. */
(()=>{
const CODE='';
let off=false;const q=new URLSearchParams(location.search);
/* Kyle's own devices: open any counted page once with ?countme=no (or ?countme=yes to undo) */
try{if(q.has('countme')){if(q.get('countme')=='no')localStorage.setItem('mhNoCount','1');else localStorage.removeItem('mhNoCount');
 const d=document.createElement('div');d.setAttribute('role','status');d.textContent=q.get('countme')=='no'?'Got it. This device won\'t be counted.':'Got it. This device will be counted.';d.style.cssText='position:fixed;z-index:99;left:50%;top:40%;transform:translate(-50%,-50%);background:#1d1d1d;color:#fff;font:700 20px/1.4 system-ui,sans-serif;padding:18px 24px;border-radius:14px;text-align:center';document.body.append(d);setTimeout(()=>d.remove(),5000)}
 off=!!localStorage.getItem('mhNoCount')}catch(e){}
const ready=CODE&&!window.REHAB&&!off&&!navigator.globalPrivacyControl&&!navigator.webdriver&&/(^|\.)muscleherohq\.fit$/.test(location.hostname);
function send(p,t,ev){if(!ready)return;let r='';if(!ev)try{const u=new URL(document.referrer);if(u.hostname!=location.hostname)r=u.origin}catch(e){}
 const a=new URLSearchParams({p,t,rnd:Math.random().toString(36).slice(2,8)});if(ev)a.set('e','true');else a.set('s',[screen.width,screen.height,devicePixelRatio||1].join(','));if(r)a.set('r',r);
 const i=new Image();i.referrerPolicy='no-referrer';i.src='https://'+CODE+'.goatcounter.com/count?'+a}
window.MHC=(name,title)=>send(name,title||name,true);
const page=()=>send(location.pathname.replace(/index\.html$/,''),document.title);
document.visibilityState=='hidden'?document.addEventListener('visibilitychange',function f(){if(document.visibilityState!='hidden'){document.removeEventListener('visibilitychange',f);page()}}):page();
window.MHCNOTE=CODE?'Visits are counted without cookies or names, so sponsors can see how many people stop by.':'';
document.querySelectorAll('[data-count-note]').forEach(e=>{e.textContent=window.MHCNOTE;e.hidden=!CODE});
})();
