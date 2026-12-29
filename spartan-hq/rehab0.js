/* Rehab version, part 1. Runs before everything else when the address ends in ?rehab.
   Nothing is saved on the device, nothing is counted, and every reload starts fresh, so the next person never sees the last person's hero. */
if(/[?&]rehab(=|&|$)/.test(location.search)){window.REHAB={};
 try{const mem={},P=Storage.prototype;P.getItem=k=>k in mem?mem[k]:null;P.setItem=(k,v)=>{mem[k]=String(v)};P.removeItem=k=>{delete mem[k]};P.clear=()=>{for(const k in mem)delete mem[k]}}catch(e){}
 document.documentElement.classList.add('rehab');
 /* no way out of the game: links are hidden and switched off */
 addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a){e.preventDefault();e.stopImmediatePropagation()}},true);
 window.open=()=>null}
